export const id = 274;
export const ids = [274, 275];
export const modules = {
  38827: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      GemsBought: () => Vk
    });
    var Qk = Gk(68),
      hk = Gk(1291),
      ck = Gk.n(hk),
      xk = Gk(1424),
      Hk = Gk(4513),
      Jk = Gk(38836),
      dk = Gk(6948),
      Zk = Gk(4204),
      jk = Gk(5038),
      Mk = Gk(3240),
      nk = Gk(6090),
      ek = Gk(4784),
      Xk = Gk(4658),
      Uk = Gk(4650),
      gk = Gk(4664),
      lk = Gk(1322);
    const pk = (0, Qk.forwardRef)((function(kk, mk) {
        var Gk, Qk;
        let {
          counting: hk
        } = kk;
        const ck = null !== (Gk = null === (Qk = (0, Xk.h)(Uk.premiumCurrencyWalletStore, !1).data) || void 0 === Qk ? void 0 : Qk.balance) && void 0 !== Gk ? Gk : null,
          xk = (0, gk.l)(gk.e, null !== ck && void 0 !== ck ? ck : 0, hk);
        return (0, lk.jsx)("div", {
          ref: mk,
          className: "GemsBoughtWallet",
          children: (0, lk.jsx)(Zk.f, {
            className: "PremiumCurrencyAmountBalance",
            amount: null === ck ? null : xk
          })
        })
      })),
      qk = 520,
      Ck = 220,
      Rk = 100;

    function Pk(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      try {
        const Qk = Jk.soundManager.play(kk, mk);
        1 !== Gk && Qk.rate(Gk)
      } catch (Qk) {
        console.warn("[gems-bought] a sound failed to play", Qk)
      }
    }

    function Lk(kk) {
      const mk = kk.getBoundingClientRect();
      if (0 === mk.width || 0 === mk.height) return !1;
      for (const Gk of document.elementsFromPoint(mk.left + mk.width / 2, mk.top + mk.height / 2))
        if (null === Gk.closest(".GemsBoughtScreen")) {
          if (kk.contains(Gk)) return !0;
          if (!Ik(Gk)) return !1
        } return !1
    }
    const ik = .9;

    function Ik(kk) {
      return !(kk instanceof HTMLImageElement || kk instanceof HTMLCanvasElement || kk instanceof HTMLVideoElement || kk instanceof HTMLIFrameElement || kk instanceof SVGElement) && [null, "::before", "::after"].every((mk => function(kk) {
        var mk;
        if ("none" !== kk.backgroundImage) return !1;
        const Gk = null === (mk = /rgba?\(([^)]*)\)/.exec(kk.backgroundColor)) || void 0 === mk ? void 0 : mk[1].split(/[\s,/]+/).filter(Boolean)[3];
        return "transparent" === kk.backgroundColor || void 0 !== Gk && Number(Gk) < ik
      }(getComputedStyle(kk, mk))))
    }

    function Tk(kk) {
      let {
        flight: mk,
        count: Gk,
        total: hk,
        endAfterMs: ck = Rk,
        takeHeld: xk,
        onDone: Hk
      } = kk;
      const Jk = (0, Qk.useRef)([]),
        dk = (0, Qk.useRef)(Hk);
      dk.current = Hk;
      const jk = (0, Qk.useRef)(xk);
      jk.current = xk;
      const Mk = (0, Qk.useRef)(null);
      return (0, Qk.useEffect)((() => {
        if (null === mk) return;
        const {
          landing: kk,
          fromX: Qk,
          fromY: xk
        } = mk, Hk = kk.getBoundingClientRect(), Zk = Hk.left + Hk.width / 2, nk = Hk.top + Hk.height / 2, ek = null === Mk.current;
        Mk.current ??= jk.current();
        const Xk = Mk.current > 0 ? Mk.current : hk,
          Uk = Math.floor(Xk / Gk);
        let lk, pk = Xk;
        gk.i.addInFlight(gk.e, ek ? Xk - Mk.current : Xk);
        const Rk = Jk.current.slice(0, Gk).map(((mk, hk) => {
          const Hk = (120 * hk / Math.max(1, Gk - 1) - 150) * Math.PI / 180,
            Jk = 70 + 37 * hk % 41,
            jk = Qk + Math.cos(Hk) * Jk,
            Mk = xk + Math.sin(Hk) * Jk,
            ek = hk === Gk - 1,
            Xk = mk.animate([{
              transform: `translate(${Qk}px, ${xk}px) scale(0.6)`,
              opacity: 0,
              easing: "ease-out"
            }, {
              transform: `translate(${jk}px, ${Mk}px) scale(1.15)`,
              opacity: 1,
              offset: .18,
              easing: "ease-out"
            }, {
              transform: `translate(${jk}px, ${Mk+4}px) scale(1)`,
              opacity: 1,
              offset: .4,
              easing: "cubic-bezier(0.55, 0, 1, 0.45)"
            }, {
              transform: `translate(${Zk}px, ${nk}px) scale(0.55)`,
              opacity: 1
            }], {
              duration: qk,
              delay: Gk > 1 ? Ck * hk / (Gk - 1) : 0,
              fill: "both"
            });
          return Xk.onfinish = () => {
            mk.style.visibility = "hidden";
            const Qk = ek ? pk : Uk;
            pk -= Qk, gk.i.addInFlight(gk.e, -Qk), kk.animate([{
              scale: ek ? "1.22" : "1.12"
            }, {
              scale: "1"
            }], {
              duration: ek ? 380 : 140,
              easing: "ease-out"
            }), Pk(ek ? "rpgHandleCoins1" : "pickUp", ek ? .45 : .3, ek ? 1 : 1 + .5 * hk / Math.max(1, Gk - 1)), ek && (lk = setTimeout((() => {
              dk.current()
            }), ck))
          }, Xk
        }));
        return () => {
          clearTimeout(lk);
          for (const kk of Rk) kk.onfinish = null, kk.cancel();
          gk.i.addInFlight(gk.e, -pk)
        }
      }), [mk, Gk, hk, ck]), (0, lk.jsx)(lk.Fragment, {
        children: Array.from({
          length: Gk
        }, ((kk, mk) => (0, lk.jsx)("div", {
          ref: kk => {
            Jk.current[mk] = kk
          },
          className: "GemsBoughtFlyingGem",
          children: (0, lk.jsx)(Zk.g, {})
        }, mk)))
      })
    }
    var vk = Gk(4777);
    const Sk = 2600,
      uk = 1900,
      Dk = 260,
      ak = 600,
      wk = 600,
      Ek = 600,
      Yk = new Set(["Escape", "Enter", " "]),
      Ok = 240,
      Kk = 250,
      bk = 580,
      tk = 920,
      Bk = 1200,
      Nk = [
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
      Wk = [{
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

    function Vk(kk) {
      var mk;
      let {
        bought: Gk
      } = kk;
      const {
        t: hk
      } = (0, xk.F)(), [Xk, Uk] = (0, Qk.useState)("load"), [qk, Ck] = (0, Qk.useState)(null), [Rk, ik] = (0, Qk.useState)(!1), [Ik] = (0, Qk.useState)(Hk.c), Vk = (0, Qk.useRef)(null), zk = (0, Qk.useRef)(null), Ak = (0, Qk.useRef)(Xk);
      Ak.current = Xk;
      const yk = null !== (mk = Wk[Gk.tier]) && void 0 !== mk ? mk : Wk[0],
        Fk = Mk.c[Gk.tier],
        fk = Gk.bonus > 0 && null !== Gk.bonusTrack,
        [rk, sk] = (0, Qk.useState)(Ik);
      (0, nk.h)(rk ? "unseen" : null), (0, Qk.useEffect)((() => {
        const kk = setTimeout((() => {
          sk(!0)
        }), Kk + 100);
        return () => {
          clearTimeout(kk)
        }
      }), []);
      const km = !Ik && void 0 !== Gk.heldInWallet,
        mm = (0, Qk.useRef)(null),
        [Gm, Qm] = (0, Qk.useState)(!1);

      function hm() {
        var kk;
        let mk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ("show" !== Ak.current) return;
        const Gk = km ? function() {
          for (const kk of gk.i.getLandings(gk.e))
            if (Lk(kk)) return kk;
          return null
        }() : null;
        if (km && null === Gk && null === mm.current && !mk) return ik(!0), void setTimeout((() => {
          Hm.current(!0)
        }));
        const Qk = null !== Gk && void 0 !== Gk ? Gk : km ? mm.current : null,
          hk = null === (kk = Vk.current) || void 0 === kk ? void 0 : kk.getBoundingClientRect();
        null !== Qk && void 0 !== hk ? (Qm(null === Gk), Ck({
          landing: Qk,
          fromX: hk.left + hk.width / 2,
          fromY: hk.top + hk.height / 2
        }), Uk("fly")) : Uk("exit")
      }

      function cm() {
        const kk = zk.current;
        "fly" === Ak.current ? (0, ek.g)(Gk) : "show" === Ak.current && null !== kk && performance.now() - kk >= Ek && hm()
      }
      const xm = (0, Qk.useRef)(cm);
      xm.current = cm;
      const Hm = (0, Qk.useRef)(hm);
      Hm.current = hm, (0, Qk.useEffect)((() => {
        const kk = document.activeElement;
        kk instanceof HTMLElement && !kk.matches("input, textarea, [contenteditable]") && kk.blur();
        const mk = kk => {
          (Yk.has(kk.key) || "Tab" === kk.key) && (kk.preventDefault(), kk.stopImmediatePropagation(), Yk.has(kk.key) && !kk.repeat && xm.current())
        };
        return window.addEventListener("keydown", mk, {
          capture: !0
        }), () => {
          window.removeEventListener("keydown", mk, {
            capture: !0
          })
        }
      }), []);
      const [Jm, dm] = (0, Qk.useState)(!1);
      (0, Qk.useEffect)((() => {
        let kk = !0;
        const mk = () => {
            kk && dm(!0)
          },
          Gk = setTimeout(mk, wk),
          Qk = Vk.current;
        Qk && Qk.decode().then(mk, mk);
        for (const hk of vk.d) Jk.soundManager.preload(hk);
        return () => {
          kk = !1, clearTimeout(Gk)
        }
      }), []), (0, Qk.useEffect)((() => {
        Jm && rk && Uk((kk => "load" === kk ? "show" : kk))
      }), [Jm, rk]), (0, Qk.useEffect)((() => {
        if ("show" === Xk) {
          zk.current = performance.now();
          const kk = [setTimeout((() => {
            Pk(yk.sting, .7)
          }), Ok), setTimeout((() => {
            Pk("exp_collect", .4)
          }), bk), setTimeout((() => {
            ik(!0)
          }), Bk), setTimeout((() => {
            fk && Pk("harp_pling", .35)
          }), tk), setTimeout((() => {
            km && Hm.current()
          }), uk), setTimeout((() => {
            Uk("exit")
          }), Sk)];
          return () => {
            for (const mk of kk) clearTimeout(mk)
          }
        }
        if ("exit" === Xk) {
          const kk = setTimeout((() => {
            (0, ek.g)(Gk)
          }), Ik ? 0 : Dk);
          return () => {
            clearTimeout(kk)
          }
        }
      }), [Xk, yk, fk, Gk, Ik, km]);
      const Zm = Gk.amount + Gk.bonus;
      return (0, lk.jsx)(dk.b, {
        className: "GemsBoughtScreen",
        close: cm,
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "gemsBought",
        closeOnPressBackground: !1,
        escDoesExit: !1,
        children: (0, lk.jsxs)("div", {
          className: ck()("GemsBought", `GemsBought_${Xk}`, `GemsBought_tier${Gk.tier}`, {
            GemsBoughtBig: yk.big,
            GemsBoughtOwnWallet: Gm
          }),
          style: {
            "--reachScale": yk.reach,
            "--stampFrom": yk.stampFrom
          },
          role: "dialog",
          "aria-modal": "true",
          "aria-label": hk("gemsBought:label", {
            amount: Zm.toLocaleString()
          }),
          children: [(0, lk.jsx)("div", {
            className: "GemsBoughtBackdrop",
            onAnimationEnd: kk => {
              kk.target === kk.currentTarget && sk(!0)
            }
          }), (0, lk.jsxs)("div", {
            className: "GemsBoughtStage",
            children: [(0, lk.jsx)("div", {
              className: "GemsBoughtRays"
            }), (0, lk.jsx)("div", {
              className: "GemsBoughtGlow"
            }), (0, lk.jsx)("div", {
              className: "GemsBoughtRing"
            }), yk.big && (0, lk.jsx)("div", {
              className: "GemsBoughtRing GemsBoughtRingSecond"
            }), (0, lk.jsx)("div", {
              className: "GemsBoughtShards",
              children: Nk.slice(0, yk.shards).map(((kk, mk) => {
                let [Gk, Qk] = kk;
                return (0, lk.jsx)("div", {
                  className: "GemsBoughtShard",
                  style: {
                    "--angle": `${Gk}deg`,
                    "--reach": Qk,
                    "--delay": mk % 4 * 25 + "ms"
                  },
                  children: (0, lk.jsx)(Zk.g, {})
                }, mk)
              }))
            }), (0, lk.jsx)("div", {
              className: "GemsBoughtPileDrop",
              children: (0, lk.jsx)("img", {
                ref: Vk,
                className: "GemsBoughtPile",
                src: Fk,
                alt: "",
                draggable: !1
              })
            })]
          }), (0, lk.jsxs)("div", {
            className: "GemsBoughtText",
            children: [(0, lk.jsx)("div", {
              className: "GemsBoughtTitle SmallTextBold",
              children: hk("gemsBought:title")
            }), (0, lk.jsxs)("div", {
              className: "GemsBoughtAmount",
              children: [(0, lk.jsx)("div", {
                className: "GemsBoughtAmountFlash"
              }), (0, lk.jsx)(Zk.g, {}), (0, lk.jsx)("span", {
                children: Gk.amount.toLocaleString()
              })]
            }), (0, lk.jsx)("div", {
              className: "GemsBoughtName SmallTextBold",
              children: hk("gemsBought:superGems")
            }), fk && (0, lk.jsx)("div", {
              className: "GemsBoughtBonus",
              children: (0, lk.jsx)(jk.d, {
                track: Gk.bonusTrack,
                compact: !0,
                kicker: hk("seasonPass:title"),
                name: hk("superGemBonuses:bonus", {
                  bonus: Gk.bonus.toLocaleString()
                })
              })
            })]
          }), km && (Rk || null !== qk) && (0, lk.jsxs)(lk.Fragment, {
            children: [(0, lk.jsx)(pk, {
              ref: mm,
              counting: Gm
            }), (0, lk.jsx)(Tk, {
              flight: qk,
              count: yk.walletGems,
              total: Zm,
              endAfterMs: Gm ? ak : void 0,
              takeHeld: () => (0, ek.y)(Gk),
              onDone: () => {
                Gm ? Uk("exit") : (0, ek.g)(Gk)
              }
            })]
          }), (0, lk.jsx)("button", {
            type: "button",
            className: "GemsBoughtTap",
            "data-pad-default-focus": !0,
            "aria-label": hk("gemsBought:tapToContinue"),
            onClick: cm
          })]
        })
      })
    }
  },
  38836: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      soundManager: () => gk,
      soundVolumes: () => Xk
    });
    var Qk = Gk(13480),
      hk = Gk(7847),
      ck = Gk(13473),
      xk = Gk(38839),
      Hk = Gk(38873),
      Jk = Gk(27),
      dk = Gk(19),
      Zk = Gk(38841),
      jk = Gk(38843),
      Mk = Gk(38849),
      nk = Gk(38858),
      ek = Gk(38871);
    const Xk = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class Uk {
      constructor(kk, mk) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new Hk.g, this._volumeMultiplier.setMultiplierType("globalVolume", mk), this._howl = (0, xk.countDecodesAs)(new hk.Howl({
          src: [...(0, Qk.q)(kk).src],
          pool: 15
        }), "sound")
      }
      play() {
        const kk = this._howl.play(ck.c);
        (0, ck.e)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), kk);
        const mk = {
          stop: () => {
            var Gk;
            return null === (Gk = this.liveHowl()) || void 0 === Gk || Gk.stop(kk), mk
          },
          fade: (Gk, Qk, hk) => {
            var ck;
            return null === (ck = this.liveHowl()) || void 0 === ck || ck.fade(Gk, Qk, hk, kk), mk
          },
          rate: Gk => {
            var Qk;
            return null === (Qk = this.liveHowl()) || void 0 === Qk || Qk.rate(Gk, kk), mk
          },
          setRelativeVolume: Gk => {
            if (Gk > 1) throw new Error("Volume should be <= 1");
            const Qk = dk.b.get("soundOnFromAd") ? Gk : 0,
              hk = this.liveHowl();
            return hk && (0, ck.e)(hk, Math.min(1, Qk * this._volumeMultiplier.getTotalMultipliedVal()), kk), mk
          }
        };
        return mk
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, ck.g)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(kk) {
        this._volumeMultiplier.setMultiplierType("globalVolume", kk), this._howl.volume(kk)
      }
    }
    const gk = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Jk.l.subscribe("appManagerUpdated|soundVolume", (kk => {
          for (const mk of Object.values(this.stereoSounds)) mk.setGlobalVolume(kk)
        }))
      }
      play(kk, mk) {
        const Gk = this.loadSound(this.stereoSounds, kk).play();
        return Gk.setRelativeVolume(mk), Gk
      }
      preload(kk) {
        const mk = (0, Qk.n)(kk) ? [kk] : (0, Qk.s)(kk);
        if (0 === mk.length) throw new Error(`Invalid sound name ${kk} (no sound has it or starts with it)`);
        for (const Gk of mk) this.loadSound(this.stereoSounds, Gk)
      }
      preloadAtIdle(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Mk.f;
        const Gk = kk.filter((kk => !this.idlePreloads.has(kk)));
        for (const hk of Gk) this.idlePreloads.add(hk);
        const Qk = this.idlePreloadGeneration;
        (0, jk.d)(Gk, {
          ...mk,
          Nm: () => Qk !== this.idlePreloadGeneration,
          fetchFile: kk => {
            this.idlePreloads.delete(kk);
            try {
              return this.preload(kk), Promise.resolve()
            } catch (mk) {
              return Promise.reject(mk)
            }
          }
        })
      }
      loadSound(kk, mk) {
        const Gk = kk[mk];
        if (Gk) return Gk;
        const hk = this.makeSound(kk, mk);
        for (const xk of null !== (ck = (0, Qk.o)(mk)) && void 0 !== ck ? ck : []) {
          var ck;
          kk[xk] || this.makeSound(kk, xk)
        }
        return hk
      }
      makeSound(kk, mk) {
        (0, nk.e)(mk);
        const Gk = new Uk(mk, dk.b.get("soundVolume"));
        return kk[mk] = Gk, Gk
      }
      freeSoundsAfterGame() {
        (0, ek.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [kk, mk] of Object.entries(this.stereoSounds)) !Zk.b.has((0, Qk.h)(kk)) && mk.loaded() && (mk.unloadOnceIdle(), delete this.stereoSounds[kk])
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);