export const id = 278;
export const ids = [278, 279];
export const modules = {
  38999: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      GemsBought: () => Mi
    });
    var ei = Ui(80),
      Ri = Ui(1320),
      Wi = Ui.n(Ri),
      mi = Ui(1470),
      li = Ui(4800),
      Gi = Ui(39004),
      Ii = Ui(7291),
      vi = Ui(4469),
      Si = Ui(5303),
      Pi = Ui(3240),
      Di = Ui(6420),
      Zi = Ui(5059),
      Xi = Ui(4943),
      Qi = Ui(4941),
      zi = Ui(4945),
      Yi = Ui(1366);
    const di = (0, ei.forwardRef)((function(ii, ui) {
        var Ui, ei;
        let {
          counting: Ri
        } = ii;
        const Wi = null !== (Ui = null === (ei = (0, Xi.i)(Qi.premiumCurrencyWalletStore, !1).data) || void 0 === ei ? void 0 : ei.balance) && void 0 !== Ui ? Ui : null,
          mi = (0, zi.h)(zi.c, null !== Wi && void 0 !== Wi ? Wi : 0, Ri);
        return (0, Yi.jsx)("div", {
          ref: ui,
          className: "GemsBoughtWallet",
          children: (0, Yi.jsx)(vi.h, {
            className: "PremiumCurrencyAmountBalance",
            amount: null === Wi ? null : mi
          })
        })
      })),
      si = 520,
      Oi = 220,
      ti = 100;

    function Ti(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      try {
        const ei = Gi.soundManager.play(ii, ui);
        1 !== Ui && ei.rate(Ui)
      } catch (ei) {
        console.warn("[gems-bought] a sound failed to play", ei)
      }
    }

    function qi(ii) {
      const ui = ii.getBoundingClientRect();
      if (0 === ui.width || 0 === ui.height) return !1;
      for (const Ui of document.elementsFromPoint(ui.left + ui.width / 2, ui.top + ui.height / 2))
        if (null === Ui.closest(".GemsBoughtScreen")) {
          if (ii.contains(Ui)) return !0;
          if (!ri(Ui)) return !1
        } return !1
    }
    const gi = .9;

    function ri(ii) {
      return !(ii instanceof HTMLImageElement || ii instanceof HTMLCanvasElement || ii instanceof HTMLVideoElement || ii instanceof HTMLIFrameElement || ii instanceof SVGElement) && [null, "::before", "::after"].every((ui => function(ii) {
        var ui;
        if ("none" !== ii.backgroundImage) return !1;
        const Ui = null === (ui = /rgba?\(([^)]*)\)/.exec(ii.backgroundColor)) || void 0 === ui ? void 0 : ui[1].split(/[\s,/]+/).filter(Boolean)[3];
        return "transparent" === ii.backgroundColor || void 0 !== Ui && Number(Ui) < gi
      }(getComputedStyle(ii, ui))))
    }

    function ki(ii) {
      let {
        flight: ui,
        count: Ui,
        total: Ri,
        endAfterMs: Wi = ti,
        takeHeld: mi,
        onDone: li
      } = ii;
      const Gi = (0, ei.useRef)([]),
        Ii = (0, ei.useRef)(li);
      Ii.current = li;
      const Si = (0, ei.useRef)(mi);
      Si.current = mi;
      const Pi = (0, ei.useRef)(null);
      return (0, ei.useEffect)((() => {
        if (null === ui) return;
        const {
          landing: ii,
          fromX: ei,
          fromY: mi
        } = ui, li = ii.getBoundingClientRect(), vi = li.left + li.width / 2, Di = li.top + li.height / 2, Zi = null === Pi.current;
        Pi.current ??= Si.current();
        const Xi = Pi.current > 0 ? Pi.current : Ri,
          Qi = Math.floor(Xi / Ui);
        let Yi, di = Xi;
        zi.f.addInFlight(zi.c, Zi ? Xi - Pi.current : Xi);
        const ti = Gi.current.slice(0, Ui).map(((ui, Ri) => {
          const li = (120 * Ri / Math.max(1, Ui - 1) - 150) * Math.PI / 180,
            Gi = 70 + 37 * Ri % 41,
            Si = ei + Math.cos(li) * Gi,
            Pi = mi + Math.sin(li) * Gi,
            Zi = Ri === Ui - 1,
            Xi = ui.animate([{
              transform: `translate(${ei}px, ${mi}px) scale(0.6)`,
              opacity: 0,
              easing: "ease-out"
            }, {
              transform: `translate(${Si}px, ${Pi}px) scale(1.15)`,
              opacity: 1,
              offset: .18,
              easing: "ease-out"
            }, {
              transform: `translate(${Si}px, ${Pi+4}px) scale(1)`,
              opacity: 1,
              offset: .4,
              easing: "cubic-bezier(0.55, 0, 1, 0.45)"
            }, {
              transform: `translate(${vi}px, ${Di}px) scale(0.55)`,
              opacity: 1
            }], {
              duration: si,
              delay: Ui > 1 ? Oi * Ri / (Ui - 1) : 0,
              fill: "both"
            });
          return Xi.onfinish = () => {
            ui.style.visibility = "hidden";
            const ei = Zi ? di : Qi;
            di -= ei, zi.f.addInFlight(zi.c, -ei), ii.animate([{
              scale: Zi ? "1.22" : "1.12"
            }, {
              scale: "1"
            }], {
              duration: Zi ? 380 : 140,
              easing: "ease-out"
            }), Ti(Zi ? "rpgHandleCoins1" : "pickUp", Zi ? .45 : .3, Zi ? 1 : 1 + .5 * Ri / Math.max(1, Ui - 1)), Zi && (Yi = setTimeout((() => {
              Ii.current()
            }), Wi))
          }, Xi
        }));
        return () => {
          clearTimeout(Yi);
          for (const ii of ti) ii.onfinish = null, ii.cancel();
          zi.f.addInFlight(zi.c, -di)
        }
      }), [ui, Ui, Ri, Wi]), (0, Yi.jsx)(Yi.Fragment, {
        children: Array.from({
          length: Ui
        }, ((ii, ui) => (0, Yi.jsx)("div", {
          ref: ii => {
            Gi.current[ui] = ii
          },
          className: "GemsBoughtFlyingGem",
          children: (0, Yi.jsx)(vi.k, {})
        }, ui)))
      })
    }
    var ji = Ui(5050);
    const ni = 2600,
      Vi = 1900,
      Hi = 260,
      Ei = 600,
      fi = 600,
      Ni = 600,
      yi = new Set(["Escape", "Enter", " "]),
      Ki = 240,
      ci = 250,
      oi = 580,
      Fi = 920,
      xi = 1200,
      ai = [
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
      Ai = [{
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

    function Mi(ii) {
      var ui;
      let {
        bought: Ui
      } = ii;
      const {
        t: Ri
      } = (0, mi.H)(), [Xi, Qi] = (0, ei.useState)("load"), [si, Oi] = (0, ei.useState)(null), [ti, gi] = (0, ei.useState)(!1), [ri] = (0, ei.useState)(li.e), Mi = (0, ei.useRef)(null), bi = (0, ei.useRef)(null), Ji = (0, ei.useRef)(Xi);
      Ji.current = Xi;
      const wi = null !== (ui = Ai[Ui.tier]) && void 0 !== ui ? ui : Ai[0],
        Bi = Pi.d[Ui.tier],
        Li = Ui.bonus > 0 && null !== Ui.bonusTrack,
        [Ci, iu] = (0, ei.useState)(ri);
      (0, Di.g)(Ci ? "unseen" : null), (0, ei.useEffect)((() => {
        const ii = setTimeout((() => {
          iu(!0)
        }), ci + 100);
        return () => {
          clearTimeout(ii)
        }
      }), []);
      const uu = !ri && void 0 !== Ui.heldInWallet,
        Uu = (0, ei.useRef)(null),
        [eu, Ru] = (0, ei.useState)(!1);

      function Wu() {
        var ii;
        let ui = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ("show" !== Ji.current) return;
        const Ui = uu ? function() {
          for (const ii of zi.f.getLandings(zi.c))
            if (qi(ii)) return ii;
          return null
        }() : null;
        if (uu && null === Ui && null === Uu.current && !ui) return gi(!0), void setTimeout((() => {
          Gu.current(!0)
        }));
        const ei = null !== Ui && void 0 !== Ui ? Ui : uu ? Uu.current : null,
          Ri = null === (ii = Mi.current) || void 0 === ii ? void 0 : ii.getBoundingClientRect();
        null !== ei && void 0 !== Ri ? (Ru(null === Ui), Oi({
          landing: ei,
          fromX: Ri.left + Ri.width / 2,
          fromY: Ri.top + Ri.height / 2
        }), Qi("fly")) : Qi("exit")
      }

      function mu() {
        const ii = bi.current;
        "fly" === Ji.current ? (0, Zi.h)(Ui) : "show" === Ji.current && null !== ii && performance.now() - ii >= Ni && Wu()
      }
      const lu = (0, ei.useRef)(mu);
      lu.current = mu;
      const Gu = (0, ei.useRef)(Wu);
      Gu.current = Wu, (0, ei.useEffect)((() => {
        const ii = document.activeElement;
        ii instanceof HTMLElement && !ii.matches("input, textarea, [contenteditable]") && ii.blur();
        const ui = ii => {
          (yi.has(ii.key) || "Tab" === ii.key) && (ii.preventDefault(), ii.stopImmediatePropagation(), yi.has(ii.key) && !ii.repeat && lu.current())
        };
        return window.addEventListener("keydown", ui, {
          capture: !0
        }), () => {
          window.removeEventListener("keydown", ui, {
            capture: !0
          })
        }
      }), []);
      const [Iu, vu] = (0, ei.useState)(!1);
      (0, ei.useEffect)((() => {
        let ii = !0;
        const ui = () => {
            ii && vu(!0)
          },
          Ui = setTimeout(ui, fi),
          ei = Mi.current;
        ei && ei.decode().then(ui, ui);
        for (const Ri of ji.e) Gi.soundManager.preload(Ri);
        return () => {
          ii = !1, clearTimeout(Ui)
        }
      }), []), (0, ei.useEffect)((() => {
        Iu && Ci && Qi((ii => "load" === ii ? "show" : ii))
      }), [Iu, Ci]), (0, ei.useEffect)((() => {
        if ("show" === Xi) {
          bi.current = performance.now();
          const ii = [setTimeout((() => {
            Ti(wi.sting, .7)
          }), Ki), setTimeout((() => {
            Ti("exp_collect", .4)
          }), oi), setTimeout((() => {
            gi(!0)
          }), xi), setTimeout((() => {
            Li && Ti("harp_pling", .35)
          }), Fi), setTimeout((() => {
            uu && Gu.current()
          }), Vi), setTimeout((() => {
            Qi("exit")
          }), ni)];
          return () => {
            for (const ui of ii) clearTimeout(ui)
          }
        }
        if ("exit" === Xi) {
          const ii = setTimeout((() => {
            (0, Zi.h)(Ui)
          }), ri ? 0 : Hi);
          return () => {
            clearTimeout(ii)
          }
        }
      }), [Xi, wi, Li, Ui, ri, uu]);
      const Su = Ui.amount + Ui.bonus;
      return (0, Yi.jsx)(Ii.d, {
        className: "GemsBoughtScreen",
        close: mu,
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "gemsBought",
        closeOnPressBackground: !1,
        escDoesExit: !1,
        children: (0, Yi.jsxs)("div", {
          className: Wi()("GemsBought", `GemsBought_${Xi}`, `GemsBought_tier${Ui.tier}`, {
            GemsBoughtBig: wi.big,
            GemsBoughtOwnWallet: eu
          }),
          style: {
            "--reachScale": wi.reach,
            "--stampFrom": wi.stampFrom
          },
          role: "dialog",
          "aria-modal": "true",
          "aria-label": Ri("gemsBought:label", {
            amount: Su.toLocaleString()
          }),
          children: [(0, Yi.jsx)("div", {
            className: "GemsBoughtBackdrop",
            onAnimationEnd: ii => {
              ii.target === ii.currentTarget && iu(!0)
            }
          }), (0, Yi.jsxs)("div", {
            className: "GemsBoughtStage",
            children: [(0, Yi.jsx)("div", {
              className: "GemsBoughtRays"
            }), (0, Yi.jsx)("div", {
              className: "GemsBoughtGlow"
            }), (0, Yi.jsx)("div", {
              className: "GemsBoughtRing"
            }), wi.big && (0, Yi.jsx)("div", {
              className: "GemsBoughtRing GemsBoughtRingSecond"
            }), (0, Yi.jsx)("div", {
              className: "GemsBoughtShards",
              children: ai.slice(0, wi.shards).map(((ii, ui) => {
                let [Ui, ei] = ii;
                return (0, Yi.jsx)("div", {
                  className: "GemsBoughtShard",
                  style: {
                    "--angle": `${Ui}deg`,
                    "--reach": ei,
                    "--delay": ui % 4 * 25 + "ms"
                  },
                  children: (0, Yi.jsx)(vi.k, {})
                }, ui)
              }))
            }), (0, Yi.jsx)("div", {
              className: "GemsBoughtPileDrop",
              children: (0, Yi.jsx)("img", {
                ref: Mi,
                className: "GemsBoughtPile",
                src: Bi,
                alt: "",
                draggable: !1
              })
            })]
          }), (0, Yi.jsxs)("div", {
            className: "GemsBoughtText",
            children: [(0, Yi.jsx)("div", {
              className: "GemsBoughtTitle SmallTextBold",
              children: Ri("gemsBought:title")
            }), (0, Yi.jsxs)("div", {
              className: "GemsBoughtAmount",
              children: [(0, Yi.jsx)("div", {
                className: "GemsBoughtAmountFlash"
              }), (0, Yi.jsx)(vi.k, {}), (0, Yi.jsx)("span", {
                children: Ui.amount.toLocaleString()
              })]
            }), (0, Yi.jsx)("div", {
              className: "GemsBoughtName SmallTextBold",
              children: Ri("gemsBought:superGems")
            }), Li && (0, Yi.jsx)("div", {
              className: "GemsBoughtBonus",
              children: (0, Yi.jsx)(Si.c, {
                track: Ui.bonusTrack,
                compact: !0,
                kicker: Ri("seasonPass:title"),
                name: Ri("superGemBonuses:bonus", {
                  bonus: Ui.bonus.toLocaleString()
                })
              })
            })]
          }), uu && (ti || null !== si) && (0, Yi.jsxs)(Yi.Fragment, {
            children: [(0, Yi.jsx)(di, {
              ref: Uu,
              counting: eu
            }), (0, Yi.jsx)(ki, {
              flight: si,
              count: wi.walletGems,
              total: Su,
              endAfterMs: eu ? Ei : void 0,
              takeHeld: () => (0, Zi.I)(Ui),
              onDone: () => {
                eu ? Qi("exit") : (0, Zi.h)(Ui)
              }
            })]
          }), (0, Yi.jsx)("button", {
            type: "button",
            className: "GemsBoughtTap",
            "data-pad-default-focus": !0,
            "aria-label": Ri("gemsBought:tapToContinue"),
            onClick: mu
          })]
        })
      })
    }
  },
  39004: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      soundManager: () => zi,
      soundVolumes: () => Xi
    });
    var ei = Ui(13801),
      Ri = Ui(8195),
      Wi = Ui(13794),
      mi = Ui(39007),
      li = Ui(39046),
      Gi = Ui(31),
      Ii = Ui(22),
      vi = Ui(39015),
      Si = Ui(39018),
      Pi = Ui(39022),
      Di = Ui(39034),
      Zi = Ui(39041);
    const Xi = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class Qi {
      constructor(ii, ui) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new li.d, this._volumeMultiplier.setMultiplierType("globalVolume", ui), this._howl = (0, mi.countDecodesAs)(new Ri.Howl({
          src: [...(0, ei.n)(ii).src],
          pool: 15
        }), "sound")
      }
      play() {
        const ii = this._howl.play(Wi.b);
        (0, Wi.c)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), ii);
        const ui = {
          stop: () => {
            var Ui;
            return null === (Ui = this.liveHowl()) || void 0 === Ui || Ui.stop(ii), ui
          },
          fade: (Ui, ei, Ri) => {
            var Wi;
            return null === (Wi = this.liveHowl()) || void 0 === Wi || Wi.fade(Ui, ei, Ri, ii), ui
          },
          rate: Ui => {
            var ei;
            return null === (ei = this.liveHowl()) || void 0 === ei || ei.rate(Ui, ii), ui
          },
          setRelativeVolume: Ui => {
            if (Ui > 1) throw new Error("Volume should be <= 1");
            const ei = Ii.c.get("soundOnFromAd") ? Ui : 0,
              Ri = this.liveHowl();
            return Ri && (0, Wi.c)(Ri, Math.min(1, ei * this._volumeMultiplier.getTotalMultipliedVal()), ii), ui
          }
        };
        return ui
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Wi.f)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(ii) {
        this._volumeMultiplier.setMultiplierType("globalVolume", ii), this._howl.volume(ii)
      }
    }
    const zi = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Gi.h.subscribe("appManagerUpdated|soundVolume", (ii => {
          for (const ui of Object.values(this.stereoSounds)) ui.setGlobalVolume(ii)
        }))
      }
      play(ii, ui) {
        const Ui = this.loadSound(this.stereoSounds, ii).play();
        return Ui.setRelativeVolume(ui), Ui
      }
      preload(ii) {
        const ui = (0, ei.i)(ii) ? [ii] : (0, ei.r)(ii);
        if (0 === ui.length) throw new Error(`Invalid sound name ${ii} (no sound has it or starts with it)`);
        for (const Ui of ui) this.loadSound(this.stereoSounds, Ui)
      }
      preloadAtIdle(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Pi.f;
        const Ui = ii.filter((ii => !this.idlePreloads.has(ii)));
        for (const Ri of Ui) this.idlePreloads.add(Ri);
        const ei = this.idlePreloadGeneration;
        (0, Si.b)(Ui, {
          ...ui,
          YU: () => ei !== this.idlePreloadGeneration,
          fetchFile: ii => {
            this.idlePreloads.delete(ii);
            try {
              return this.preload(ii), Promise.resolve()
            } catch (ui) {
              return Promise.reject(ui)
            }
          }
        })
      }
      loadSound(ii, ui) {
        const Ui = ii[ui];
        if (Ui) return Ui;
        const Ri = this.makeSound(ii, ui);
        for (const mi of null !== (Wi = (0, ei.j)(ui)) && void 0 !== Wi ? Wi : []) {
          var Wi;
          ii[mi] || this.makeSound(ii, mi)
        }
        return Ri
      }
      makeSound(ii, ui) {
        (0, Di.b)(ui);
        const Ui = new Qi(ui, Ii.c.get("soundVolume"));
        return ii[ui] = Ui, Ui
      }
      freeSoundsAfterGame() {
        (0, Zi.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [ii, ui] of Object.entries(this.stereoSounds)) !vi.d.has((0, ei.e)(ii)) && ui.loaded() && (ui.unloadOnceIdle(), delete this.stereoSounds[ii])
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);