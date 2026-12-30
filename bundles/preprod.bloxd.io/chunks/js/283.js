export const id = 283;
export const ids = [283, 284];
export const modules = {
  39464: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      GemsBought: () => Wm
    });
    var am = Qm(54),
      Xm = Qm(1349),
      Om = Qm.n(Xm),
      nm = Qm(1469),
      gm = Qm(3821),
      Ym = Qm(39467),
      cm = Qm(7663),
      Km = Qm(4998),
      ym = Qm(5896),
      em = Qm(4073),
      Fm = Qm(6747),
      bm = Qm(5689),
      Vm = Qm(3370),
      Dm = Qm(5522),
      um = Qm(5530),
      Pm = Qm(1375);
    const tm = (0, am.forwardRef)((function(mm, xm) {
        var Qm, am;
        let {
          counting: Xm
        } = mm;
        const Om = null !== (Qm = null === (am = (0, Vm.f)(Dm.premiumCurrencyWalletStore, !1).data) || void 0 === am ? void 0 : am.balance) && void 0 !== Qm ? Qm : null,
          nm = (0, um.l)(um.b, null !== Om && void 0 !== Om ? Om : 0, Xm);
        return (0, Pm.jsx)("div", {
          ref: xm,
          className: "GemsBoughtWallet",
          children: (0, Pm.jsx)(Km.j, {
            className: "PremiumCurrencyAmountBalance",
            amount: null === Om ? null : nm
          })
        })
      })),
      Jm = 520,
      Am = 220,
      Zm = 100;

    function km(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      try {
        const am = Ym.soundManager.play(mm, xm);
        1 !== Qm && am.rate(Qm)
      } catch (am) {
        console.warn("[gems-bought] a sound failed to play", am)
      }
    }

    function om(mm) {
      const xm = mm.getBoundingClientRect();
      if (0 === xm.width || 0 === xm.height) return !1;
      for (const Qm of document.elementsFromPoint(xm.left + xm.width / 2, xm.top + xm.height / 2))
        if (null === Qm.closest(".GemsBoughtScreen")) {
          if (mm.contains(Qm)) return !0;
          if (!Tm(Qm)) return !1
        } return !1
    }
    const Sm = .9;

    function Tm(mm) {
      return !(mm instanceof HTMLImageElement || mm instanceof HTMLCanvasElement || mm instanceof HTMLVideoElement || mm instanceof HTMLIFrameElement || mm instanceof SVGElement) && [null, "::before", "::after"].every((xm => function(mm) {
        var xm;
        if ("none" !== mm.backgroundImage) return !1;
        const Qm = null === (xm = /rgba?\(([^)]*)\)/.exec(mm.backgroundColor)) || void 0 === xm ? void 0 : xm[1].split(/[\s,/]+/).filter(Boolean)[3];
        return "transparent" === mm.backgroundColor || void 0 !== Qm && Number(Qm) < Sm
      }(getComputedStyle(mm, xm))))
    }

    function rm(mm) {
      let {
        flight: xm,
        count: Qm,
        total: Xm,
        endAfterMs: Om = Zm,
        takeHeld: nm,
        onDone: gm
      } = mm;
      const Ym = (0, am.useRef)([]),
        cm = (0, am.useRef)(gm);
      cm.current = gm;
      const ym = (0, am.useRef)(nm);
      ym.current = nm;
      const em = (0, am.useRef)(null);
      return (0, am.useEffect)((() => {
        if (null === xm) return;
        const {
          landing: mm,
          fromX: am,
          fromY: nm
        } = xm, gm = mm.getBoundingClientRect(), Km = gm.left + gm.width / 2, Fm = gm.top + gm.height / 2, bm = null === em.current;
        em.current ??= ym.current();
        const Vm = em.current > 0 ? em.current : Xm,
          Dm = Math.floor(Vm / Qm);
        let Pm, tm = Vm;
        um.e.addInFlight(um.b, bm ? Vm - em.current : Vm);
        const Zm = Ym.current.slice(0, Qm).map(((xm, Xm) => {
          const gm = (120 * Xm / Math.max(1, Qm - 1) - 150) * Math.PI / 180,
            Ym = 70 + 37 * Xm % 41,
            ym = am + Math.cos(gm) * Ym,
            em = nm + Math.sin(gm) * Ym,
            bm = Xm === Qm - 1,
            Vm = xm.animate([{
              transform: `translate(${am}px, ${nm}px) scale(0.6)`,
              opacity: 0,
              easing: "ease-out"
            }, {
              transform: `translate(${ym}px, ${em}px) scale(1.15)`,
              opacity: 1,
              offset: .18,
              easing: "ease-out"
            }, {
              transform: `translate(${ym}px, ${em+4}px) scale(1)`,
              opacity: 1,
              offset: .4,
              easing: "cubic-bezier(0.55, 0, 1, 0.45)"
            }, {
              transform: `translate(${Km}px, ${Fm}px) scale(0.55)`,
              opacity: 1
            }], {
              duration: Jm,
              delay: Qm > 1 ? Am * Xm / (Qm - 1) : 0,
              fill: "both"
            });
          return Vm.onfinish = () => {
            xm.style.visibility = "hidden";
            const am = bm ? tm : Dm;
            tm -= am, um.e.addInFlight(um.b, -am), mm.animate([{
              scale: bm ? "1.22" : "1.12"
            }, {
              scale: "1"
            }], {
              duration: bm ? 380 : 140,
              easing: "ease-out"
            }), km(bm ? "rpgHandleCoins1" : "pickUp", bm ? .45 : .3, bm ? 1 : 1 + .5 * Xm / Math.max(1, Qm - 1)), bm && (Pm = setTimeout((() => {
              cm.current()
            }), Om))
          }, Vm
        }));
        return () => {
          clearTimeout(Pm);
          for (const mm of Zm) mm.onfinish = null, mm.cancel();
          um.e.addInFlight(um.b, -tm)
        }
      }), [xm, Qm, Xm, Om]), (0, Pm.jsx)(Pm.Fragment, {
        children: Array.from({
          length: Qm
        }, ((mm, xm) => (0, Pm.jsx)("div", {
          ref: mm => {
            Ym.current[xm] = mm
          },
          className: "GemsBoughtFlyingGem",
          children: (0, Pm.jsx)(Km.l, {})
        }, xm)))
      })
    }
    var dm = Qm(5683);
    const sm = 2600,
      Gm = 1900,
      fm = 260,
      hm = 600,
      Um = 600,
      Nm = 600,
      wm = new Set(["Escape", "Enter", " "]),
      Im = 240,
      Em = 250,
      Bm = 580,
      pm = 920,
      lm = 1200,
      Mm = [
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
      im = [{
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

    function Wm(mm) {
      var xm;
      let {
        bought: Qm
      } = mm;
      const {
        t: Xm
      } = (0, nm.A)(), [Vm, Dm] = (0, am.useState)("load"), [Jm, Am] = (0, am.useState)(null), [Zm, Sm] = (0, am.useState)(!1), [Tm] = (0, am.useState)(gm.d), Wm = (0, am.useRef)(null), jm = (0, am.useRef)(null), qm = (0, am.useRef)(Vm);
      qm.current = Vm;
      const zm = null !== (xm = im[Qm.tier]) && void 0 !== xm ? xm : im[0],
        Lm = em.b[Qm.tier],
        Cm = Qm.bonus > 0 && null !== Qm.bonusTrack,
        [Rm, Hm] = (0, am.useState)(Tm);
      (0, Fm.e)(Rm ? "unseen" : null), (0, am.useEffect)((() => {
        const mm = setTimeout((() => {
          Hm(!0)
        }), Em + 100);
        return () => {
          clearTimeout(mm)
        }
      }), []);
      const mx = !Tm && void 0 !== Qm.heldInWallet,
        xx = (0, am.useRef)(null),
        [Qx, ax] = (0, am.useState)(!1);

      function Xx() {
        var mm;
        let xm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ("show" !== qm.current) return;
        const Qm = mx ? function() {
          for (const mm of um.e.getLandings(um.b))
            if (om(mm)) return mm;
          return null
        }() : null;
        if (mx && null === Qm && null === xx.current && !xm) return Sm(!0), void setTimeout((() => {
          gx.current(!0)
        }));
        const am = null !== Qm && void 0 !== Qm ? Qm : mx ? xx.current : null,
          Xm = null === (mm = Wm.current) || void 0 === mm ? void 0 : mm.getBoundingClientRect();
        null !== am && void 0 !== Xm ? (ax(null === Qm), Am({
          landing: am,
          fromX: Xm.left + Xm.width / 2,
          fromY: Xm.top + Xm.height / 2
        }), Dm("fly")) : Dm("exit")
      }

      function Ox() {
        const mm = jm.current;
        "fly" === qm.current ? (0, bm.j)(Qm) : "show" === qm.current && null !== mm && performance.now() - mm >= Nm && Xx()
      }
      const nx = (0, am.useRef)(Ox);
      nx.current = Ox;
      const gx = (0, am.useRef)(Xx);
      gx.current = Xx, (0, am.useEffect)((() => {
        const mm = document.activeElement;
        mm instanceof HTMLElement && !mm.matches("input, textarea, [contenteditable]") && mm.blur();
        const xm = mm => {
          (wm.has(mm.key) || "Tab" === mm.key) && (mm.preventDefault(), mm.stopImmediatePropagation(), wm.has(mm.key) && !mm.repeat && nx.current())
        };
        return window.addEventListener("keydown", xm, {
          capture: !0
        }), () => {
          window.removeEventListener("keydown", xm, {
            capture: !0
          })
        }
      }), []);
      const [Yx, vx] = (0, am.useState)(!1);
      (0, am.useEffect)((() => {
        let mm = !0;
        const xm = () => {
            mm && vx(!0)
          },
          Qm = setTimeout(xm, Um),
          am = Wm.current;
        am && am.decode().then(xm, xm);
        for (const Xm of dm.d) Ym.soundManager.preload(Xm);
        return () => {
          mm = !1, clearTimeout(Qm)
        }
      }), []), (0, am.useEffect)((() => {
        Yx && Rm && Dm((mm => "load" === mm ? "show" : mm))
      }), [Yx, Rm]), (0, am.useEffect)((() => {
        if ("show" === Vm) {
          jm.current = performance.now();
          const mm = [setTimeout((() => {
            km(zm.sting, .7)
          }), Im), setTimeout((() => {
            km("exp_collect", .4)
          }), Bm), setTimeout((() => {
            Sm(!0)
          }), lm), setTimeout((() => {
            Cm && km("harp_pling", .35)
          }), pm), setTimeout((() => {
            mx && gx.current()
          }), Gm), setTimeout((() => {
            Dm("exit")
          }), sm)];
          return () => {
            for (const xm of mm) clearTimeout(xm)
          }
        }
        if ("exit" === Vm) {
          const mm = setTimeout((() => {
            (0, bm.j)(Qm)
          }), Tm ? 0 : fm);
          return () => {
            clearTimeout(mm)
          }
        }
      }), [Vm, zm, Cm, Qm, Tm, mx]);
      const cx = Qm.amount + Qm.bonus;
      return (0, Pm.jsx)(cm.e, {
        className: "GemsBoughtScreen",
        close: Ox,
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "gemsBought",
        closeOnPressBackground: !1,
        escDoesExit: !1,
        children: (0, Pm.jsxs)("div", {
          className: Om()("GemsBought", `GemsBought_${Vm}`, `GemsBought_tier${Qm.tier}`, {
            GemsBoughtBig: zm.big,
            GemsBoughtOwnWallet: Qx
          }),
          style: {
            "--reachScale": zm.reach,
            "--stampFrom": zm.stampFrom
          },
          role: "dialog",
          "aria-modal": "true",
          "aria-label": Xm("gemsBought:label", {
            amount: cx.toLocaleString()
          }),
          children: [(0, Pm.jsx)("div", {
            className: "GemsBoughtBackdrop",
            onAnimationEnd: mm => {
              mm.target === mm.currentTarget && Hm(!0)
            }
          }), (0, Pm.jsxs)("div", {
            className: "GemsBoughtStage",
            children: [(0, Pm.jsx)("div", {
              className: "GemsBoughtRays"
            }), (0, Pm.jsx)("div", {
              className: "GemsBoughtGlow"
            }), (0, Pm.jsx)("div", {
              className: "GemsBoughtRing"
            }), zm.big && (0, Pm.jsx)("div", {
              className: "GemsBoughtRing GemsBoughtRingSecond"
            }), (0, Pm.jsx)("div", {
              className: "GemsBoughtShards",
              children: Mm.slice(0, zm.shards).map(((mm, xm) => {
                let [Qm, am] = mm;
                return (0, Pm.jsx)("div", {
                  className: "GemsBoughtShard",
                  style: {
                    "--angle": `${Qm}deg`,
                    "--reach": am,
                    "--delay": xm % 4 * 25 + "ms"
                  },
                  children: (0, Pm.jsx)(Km.l, {})
                }, xm)
              }))
            }), (0, Pm.jsx)("div", {
              className: "GemsBoughtPileDrop",
              children: (0, Pm.jsx)("img", {
                ref: Wm,
                className: "GemsBoughtPile",
                src: Lm,
                alt: "",
                draggable: !1
              })
            })]
          }), (0, Pm.jsxs)("div", {
            className: "GemsBoughtText",
            children: [(0, Pm.jsx)("div", {
              className: "GemsBoughtTitle SmallTextBold",
              children: Xm("gemsBought:title")
            }), (0, Pm.jsxs)("div", {
              className: "GemsBoughtAmount",
              children: [(0, Pm.jsx)("div", {
                className: "GemsBoughtAmountFlash"
              }), (0, Pm.jsx)(Km.l, {}), (0, Pm.jsx)("span", {
                children: Qm.amount.toLocaleString()
              })]
            }), (0, Pm.jsx)("div", {
              className: "GemsBoughtName SmallTextBold",
              children: Xm("gemsBought:superGems")
            }), Cm && (0, Pm.jsx)("div", {
              className: "GemsBoughtBonus",
              children: (0, Pm.jsx)(ym.c, {
                track: Qm.bonusTrack,
                compact: !0,
                kicker: Xm("seasonPass:title"),
                name: Xm("superGemBonuses:bonus", {
                  bonus: Qm.bonus.toLocaleString()
                })
              })
            })]
          }), mx && (Zm || null !== Jm) && (0, Pm.jsxs)(Pm.Fragment, {
            children: [(0, Pm.jsx)(tm, {
              ref: xx,
              counting: Qx
            }), (0, Pm.jsx)(rm, {
              flight: Jm,
              count: zm.walletGems,
              total: cx,
              endAfterMs: Qx ? hm : void 0,
              takeHeld: () => (0, bm.G)(Qm),
              onDone: () => {
                Qx ? Dm("exit") : (0, bm.j)(Qm)
              }
            })]
          }), (0, Pm.jsx)("button", {
            type: "button",
            className: "GemsBoughtTap",
            "data-click-sound": "off",
            "data-pad-default-focus": !0,
            "aria-label": Xm("gemsBought:tapToContinue"),
            onClick: Ox
          })]
        })
      })
    }
  },
  39467: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      soundManager: () => um,
      soundVolumes: () => Vm
    });
    var am = Qm(14117),
      Xm = Qm(8598),
      Om = Qm(14109),
      nm = Qm(39471),
      gm = Qm(39491),
      Ym = Qm(23),
      cm = Qm(16),
      Km = Qm(39477),
      ym = Qm(14123),
      em = Qm(14127),
      Fm = Qm(14111),
      bm = Qm(39485);
    const Vm = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class Dm {
      constructor(mm, xm) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new gm.e, this._volumeMultiplier.setMultiplierType("globalVolume", xm), this._howl = (0, nm.countDecodesAs)(new Xm.Howl({
          src: [...(0, am.s)(mm).src],
          pool: 15
        }), "sound")
      }
      play(mm) {
        if (mm > 1) throw new Error("Volume should be <= 1");
        const xm = cm.e.get("soundOnFromAd") ? mm : 0,
          Qm = (0, Om.e)(this._howl, Math.min(1, xm * this._volumeMultiplier.getTotalMultipliedVal())),
          am = {
            stop: () => {
              var mm;
              return null === (mm = this.liveHowl()) || void 0 === mm || mm.stop(Qm), am
            },
            fade: (mm, xm, Xm) => {
              var Om;
              return null === (Om = this.liveHowl()) || void 0 === Om || Om.fade(mm, xm, Xm, Qm), am
            },
            rate: mm => {
              var xm;
              return null === (xm = this.liveHowl()) || void 0 === xm || xm.rate(mm, Qm), am
            }
          };
        return am
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Om.i)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(mm) {
        this._volumeMultiplier.setMultiplierType("globalVolume", mm), this._howl.volume(mm)
      }
    }
    const um = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Ym.k.subscribe("appManagerUpdated|soundVolume", (mm => {
          for (const xm of Object.values(this.stereoSounds)) xm.setGlobalVolume(mm)
        }))
      }
      play(mm, xm) {
        return this.loadSound(this.stereoSounds, mm).play(xm)
      }
      preload(mm) {
        const xm = (0, am.n)(mm) ? [mm] : (0, am.u)(mm);
        if (0 === xm.length) throw new Error(`Invalid sound name ${mm} (no sound has it or starts with it)`);
        for (const Qm of xm) this.loadSound(this.stereoSounds, Qm)
      }
      preloadAtIdle(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : em.f;
        const Qm = mm.filter((mm => !this.idlePreloads.has(mm)));
        for (const Xm of Qm) this.idlePreloads.add(Xm);
        const am = this.idlePreloadGeneration;
        (0, ym.d)(Qm, {
          ...xm,
          bQ: () => am !== this.idlePreloadGeneration,
          fetchFile: mm => {
            this.idlePreloads.delete(mm);
            try {
              return this.preload(mm), Promise.resolve()
            } catch (xm) {
              return Promise.reject(xm)
            }
          }
        })
      }
      loadSound(mm, xm) {
        const Qm = mm[xm];
        if (Qm) return Qm;
        const Xm = this.makeSound(mm, xm);
        for (const nm of null !== (Om = (0, am.r)(xm)) && void 0 !== Om ? Om : []) {
          var Om;
          mm[nm] || this.makeSound(mm, nm)
        }
        return Xm
      }
      makeSound(mm, xm) {
        (0, Fm.e)(xm);
        const Qm = new Dm(xm, cm.e.get("soundVolume"));
        return mm[xm] = Qm, Qm
      }
      freeSoundsAfterGame() {
        (0, bm.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [mm, xm] of Object.entries(this.stereoSounds)) !Km.d.has((0, am.h)(mm)) && xm.loaded() && (xm.unloadOnceIdle(), delete this.stereoSounds[mm])
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);