export const id = 278;
export const ids = [278, 279];
export const modules = {
  39054: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      GemsBought: () => ot
    });
    var kt = Bt(69),
      St = Bt(1313),
      Nt = Bt.n(St),
      gt = Bt(1452),
      Lt = Bt(4688),
      Yt = Bt(39058),
      Dt = Bt(7135),
      dt = Bt(4354),
      xt = Bt(5180),
      nt = Bt(3188),
      Ut = Bt(6239),
      Mt = Bt(4950),
      it = Bt(4833),
      Wt = Bt(4825),
      ft = Bt(4839),
      Kt = Bt(1338);
    const Zt = (0, kt.forwardRef)((function(tt, rt) {
        var Bt, kt;
        let {
          counting: St
        } = tt;
        const Nt = null !== (Bt = null === (kt = (0, it.i)(Wt.premiumCurrencyWalletStore, !1).data) || void 0 === kt ? void 0 : kt.balance) && void 0 !== Bt ? Bt : null,
          gt = (0, ft.f)(ft.c, null !== Nt && void 0 !== Nt ? Nt : 0, St);
        return (0, Kt.jsx)("div", {
          ref: rt,
          className: "GemsBoughtWallet",
          children: (0, Kt.jsx)(dt.h, {
            className: "PremiumCurrencyAmountBalance",
            amount: null === Nt ? null : gt
          })
        })
      })),
      Xt = 520,
      Qt = 220,
      wt = 100;

    function ht(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      try {
        const kt = Yt.soundManager.play(tt, rt);
        1 !== Bt && kt.rate(Bt)
      } catch (kt) {
        console.warn("[gems-bought] a sound failed to play", kt)
      }
    }

    function Ot(tt) {
      const rt = tt.getBoundingClientRect();
      if (0 === rt.width || 0 === rt.height) return !1;
      for (const Bt of document.elementsFromPoint(rt.left + rt.width / 2, rt.top + rt.height / 2))
        if (null === Bt.closest(".GemsBoughtScreen")) {
          if (tt.contains(Bt)) return !0;
          if (!Pt(Bt)) return !1
        } return !1
    }
    const jt = .9;

    function Pt(tt) {
      return !(tt instanceof HTMLImageElement || tt instanceof HTMLCanvasElement || tt instanceof HTMLVideoElement || tt instanceof HTMLIFrameElement || tt instanceof SVGElement) && [null, "::before", "::after"].every((rt => function(tt) {
        var rt;
        if ("none" !== tt.backgroundImage) return !1;
        const Bt = null === (rt = /rgba?\(([^)]*)\)/.exec(tt.backgroundColor)) || void 0 === rt ? void 0 : rt[1].split(/[\s,/]+/).filter(Boolean)[3];
        return "transparent" === tt.backgroundColor || void 0 !== Bt && Number(Bt) < jt
      }(getComputedStyle(tt, rt))))
    }

    function ct(tt) {
      let {
        flight: rt,
        count: Bt,
        total: St,
        endAfterMs: Nt = wt,
        takeHeld: gt,
        onDone: Lt
      } = tt;
      const Yt = (0, kt.useRef)([]),
        Dt = (0, kt.useRef)(Lt);
      Dt.current = Lt;
      const xt = (0, kt.useRef)(gt);
      xt.current = gt;
      const nt = (0, kt.useRef)(null);
      return (0, kt.useEffect)((() => {
        if (null === rt) return;
        const {
          landing: tt,
          fromX: kt,
          fromY: gt
        } = rt, Lt = tt.getBoundingClientRect(), dt = Lt.left + Lt.width / 2, Ut = Lt.top + Lt.height / 2, Mt = null === nt.current;
        nt.current ??= xt.current();
        const it = nt.current > 0 ? nt.current : St,
          Wt = Math.floor(it / Bt);
        let Kt, Zt = it;
        ft.d.addInFlight(ft.c, Mt ? it - nt.current : it);
        const wt = Yt.current.slice(0, Bt).map(((rt, St) => {
          const Lt = (120 * St / Math.max(1, Bt - 1) - 150) * Math.PI / 180,
            Yt = 70 + 37 * St % 41,
            xt = kt + Math.cos(Lt) * Yt,
            nt = gt + Math.sin(Lt) * Yt,
            Mt = St === Bt - 1,
            it = rt.animate([{
              transform: `translate(${kt}px, ${gt}px) scale(0.6)`,
              opacity: 0,
              easing: "ease-out"
            }, {
              transform: `translate(${xt}px, ${nt}px) scale(1.15)`,
              opacity: 1,
              offset: .18,
              easing: "ease-out"
            }, {
              transform: `translate(${xt}px, ${nt+4}px) scale(1)`,
              opacity: 1,
              offset: .4,
              easing: "cubic-bezier(0.55, 0, 1, 0.45)"
            }, {
              transform: `translate(${dt}px, ${Ut}px) scale(0.55)`,
              opacity: 1
            }], {
              duration: Xt,
              delay: Bt > 1 ? Qt * St / (Bt - 1) : 0,
              fill: "both"
            });
          return it.onfinish = () => {
            rt.style.visibility = "hidden";
            const kt = Mt ? Zt : Wt;
            Zt -= kt, ft.d.addInFlight(ft.c, -kt), tt.animate([{
              scale: Mt ? "1.22" : "1.12"
            }, {
              scale: "1"
            }], {
              duration: Mt ? 380 : 140,
              easing: "ease-out"
            }), ht(Mt ? "rpgHandleCoins1" : "pickUp", Mt ? .45 : .3, Mt ? 1 : 1 + .5 * St / Math.max(1, Bt - 1)), Mt && (Kt = setTimeout((() => {
              Dt.current()
            }), Nt))
          }, it
        }));
        return () => {
          clearTimeout(Kt);
          for (const tt of wt) tt.onfinish = null, tt.cancel();
          ft.d.addInFlight(ft.c, -Zt)
        }
      }), [rt, Bt, St, Nt]), (0, Kt.jsx)(Kt.Fragment, {
        children: Array.from({
          length: Bt
        }, ((tt, rt) => (0, Kt.jsx)("div", {
          ref: tt => {
            Yt.current[rt] = tt
          },
          className: "GemsBoughtFlyingGem",
          children: (0, Kt.jsx)(dt.i, {})
        }, rt)))
      })
    }
    var bt = Bt(4942);
    const mt = 2600,
      yt = 1900,
      Ft = 260,
      pt = 600,
      st = 600,
      Ct = 600,
      Vt = new Set(["Escape", "Enter", " "]),
      Tt = 240,
      ut = 250,
      Jt = 580,
      At = 920,
      qt = 1200,
      zt = [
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
      lt = [{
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

    function ot(tt) {
      var rt;
      let {
        bought: Bt
      } = tt;
      const {
        t: St
      } = (0, gt.B)(), [it, Wt] = (0, kt.useState)("load"), [Xt, Qt] = (0, kt.useState)(null), [wt, jt] = (0, kt.useState)(!1), [Pt] = (0, kt.useState)(Lt.d), ot = (0, kt.useRef)(null), et = (0, kt.useRef)(null), Ht = (0, kt.useRef)(it);
      Ht.current = it;
      const vt = null !== (rt = lt[Bt.tier]) && void 0 !== rt ? rt : lt[0],
        It = nt.c[Bt.tier],
        Gt = Bt.bonus > 0 && null !== Bt.bonusTrack,
        [Rt, Et] = (0, kt.useState)(Pt);
      (0, Ut.e)(Rt ? "unseen" : null), (0, kt.useEffect)((() => {
        const tt = setTimeout((() => {
          Et(!0)
        }), ut + 100);
        return () => {
          clearTimeout(tt)
        }
      }), []);
      const tr = !Pt && void 0 !== Bt.heldInWallet,
        rr = (0, kt.useRef)(null),
        [Br, kr] = (0, kt.useState)(!1);

      function Sr() {
        var tt;
        let rt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ("show" !== Ht.current) return;
        const Bt = tr ? function() {
          for (const tt of ft.d.getLandings(ft.c))
            if (Ot(tt)) return tt;
          return null
        }() : null;
        if (tr && null === Bt && null === rr.current && !rt) return jt(!0), void setTimeout((() => {
          Lr.current(!0)
        }));
        const kt = null !== Bt && void 0 !== Bt ? Bt : tr ? rr.current : null,
          St = null === (tt = ot.current) || void 0 === tt ? void 0 : tt.getBoundingClientRect();
        null !== kt && void 0 !== St ? (kr(null === Bt), Qt({
          landing: kt,
          fromX: St.left + St.width / 2,
          fromY: St.top + St.height / 2
        }), Wt("fly")) : Wt("exit")
      }

      function Nr() {
        const tt = et.current;
        "fly" === Ht.current ? (0, Mt.l)(Bt) : "show" === Ht.current && null !== tt && performance.now() - tt >= Ct && Sr()
      }
      const gr = (0, kt.useRef)(Nr);
      gr.current = Nr;
      const Lr = (0, kt.useRef)(Sr);
      Lr.current = Sr, (0, kt.useEffect)((() => {
        const tt = document.activeElement;
        tt instanceof HTMLElement && !tt.matches("input, textarea, [contenteditable]") && tt.blur();
        const rt = tt => {
          (Vt.has(tt.key) || "Tab" === tt.key) && (tt.preventDefault(), tt.stopImmediatePropagation(), Vt.has(tt.key) && !tt.repeat && gr.current())
        };
        return window.addEventListener("keydown", rt, {
          capture: !0
        }), () => {
          window.removeEventListener("keydown", rt, {
            capture: !0
          })
        }
      }), []);
      const [Yr, Dr] = (0, kt.useState)(!1);
      (0, kt.useEffect)((() => {
        let tt = !0;
        const rt = () => {
            tt && Dr(!0)
          },
          Bt = setTimeout(rt, st),
          kt = ot.current;
        kt && kt.decode().then(rt, rt);
        for (const St of bt.c) Yt.soundManager.preload(St);
        return () => {
          tt = !1, clearTimeout(Bt)
        }
      }), []), (0, kt.useEffect)((() => {
        Yr && Rt && Wt((tt => "load" === tt ? "show" : tt))
      }), [Yr, Rt]), (0, kt.useEffect)((() => {
        if ("show" === it) {
          et.current = performance.now();
          const tt = [setTimeout((() => {
            ht(vt.sting, .7)
          }), Tt), setTimeout((() => {
            ht("exp_collect", .4)
          }), Jt), setTimeout((() => {
            jt(!0)
          }), qt), setTimeout((() => {
            Gt && ht("harp_pling", .35)
          }), At), setTimeout((() => {
            tr && Lr.current()
          }), yt), setTimeout((() => {
            Wt("exit")
          }), mt)];
          return () => {
            for (const rt of tt) clearTimeout(rt)
          }
        }
        if ("exit" === it) {
          const tt = setTimeout((() => {
            (0, Mt.l)(Bt)
          }), Pt ? 0 : Ft);
          return () => {
            clearTimeout(tt)
          }
        }
      }), [it, vt, Gt, Bt, Pt, tr]);
      const dr = Bt.amount + Bt.bonus;
      return (0, Kt.jsx)(Dt.d, {
        className: "GemsBoughtScreen",
        close: Nr,
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "gemsBought",
        closeOnPressBackground: !1,
        escDoesExit: !1,
        children: (0, Kt.jsxs)("div", {
          className: Nt()("GemsBought", `GemsBought_${it}`, `GemsBought_tier${Bt.tier}`, {
            GemsBoughtBig: vt.big,
            GemsBoughtOwnWallet: Br
          }),
          style: {
            "--reachScale": vt.reach,
            "--stampFrom": vt.stampFrom
          },
          role: "dialog",
          "aria-modal": "true",
          "aria-label": St("gemsBought:label", {
            amount: dr.toLocaleString()
          }),
          children: [(0, Kt.jsx)("div", {
            className: "GemsBoughtBackdrop",
            onAnimationEnd: tt => {
              tt.target === tt.currentTarget && Et(!0)
            }
          }), (0, Kt.jsxs)("div", {
            className: "GemsBoughtStage",
            children: [(0, Kt.jsx)("div", {
              className: "GemsBoughtRays"
            }), (0, Kt.jsx)("div", {
              className: "GemsBoughtGlow"
            }), (0, Kt.jsx)("div", {
              className: "GemsBoughtRing"
            }), vt.big && (0, Kt.jsx)("div", {
              className: "GemsBoughtRing GemsBoughtRingSecond"
            }), (0, Kt.jsx)("div", {
              className: "GemsBoughtShards",
              children: zt.slice(0, vt.shards).map(((tt, rt) => {
                let [Bt, kt] = tt;
                return (0, Kt.jsx)("div", {
                  className: "GemsBoughtShard",
                  style: {
                    "--angle": `${Bt}deg`,
                    "--reach": kt,
                    "--delay": rt % 4 * 25 + "ms"
                  },
                  children: (0, Kt.jsx)(dt.i, {})
                }, rt)
              }))
            }), (0, Kt.jsx)("div", {
              className: "GemsBoughtPileDrop",
              children: (0, Kt.jsx)("img", {
                ref: ot,
                className: "GemsBoughtPile",
                src: It,
                alt: "",
                draggable: !1
              })
            })]
          }), (0, Kt.jsxs)("div", {
            className: "GemsBoughtText",
            children: [(0, Kt.jsx)("div", {
              className: "GemsBoughtTitle SmallTextBold",
              children: St("gemsBought:title")
            }), (0, Kt.jsxs)("div", {
              className: "GemsBoughtAmount",
              children: [(0, Kt.jsx)("div", {
                className: "GemsBoughtAmountFlash"
              }), (0, Kt.jsx)(dt.i, {}), (0, Kt.jsx)("span", {
                children: Bt.amount.toLocaleString()
              })]
            }), (0, Kt.jsx)("div", {
              className: "GemsBoughtName SmallTextBold",
              children: St("gemsBought:superGems")
            }), Gt && (0, Kt.jsx)("div", {
              className: "GemsBoughtBonus",
              children: (0, Kt.jsx)(xt.c, {
                track: Bt.bonusTrack,
                compact: !0,
                kicker: St("seasonPass:title"),
                name: St("superGemBonuses:bonus", {
                  bonus: Bt.bonus.toLocaleString()
                })
              })
            })]
          }), tr && (wt || null !== Xt) && (0, Kt.jsxs)(Kt.Fragment, {
            children: [(0, Kt.jsx)(Zt, {
              ref: rr,
              counting: Br
            }), (0, Kt.jsx)(ct, {
              flight: Xt,
              count: vt.walletGems,
              total: dr,
              endAfterMs: Br ? pt : void 0,
              takeHeld: () => (0, Mt.N)(Bt),
              onDone: () => {
                Br ? Wt("exit") : (0, Mt.l)(Bt)
              }
            })]
          }), (0, Kt.jsx)("button", {
            type: "button",
            className: "GemsBoughtTap",
            "data-pad-default-focus": !0,
            "aria-label": St("gemsBought:tapToContinue"),
            onClick: Nr
          })]
        })
      })
    }
  },
  39058: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      soundManager: () => ft,
      soundVolumes: () => it
    });
    var kt = Bt(13672),
      St = Bt(8159),
      Nt = Bt(13665),
      gt = Bt(39064),
      Lt = Bt(39109),
      Yt = Bt(19),
      Dt = Bt(13),
      dt = Bt(39069),
      xt = Bt(39073),
      nt = Bt(39075),
      Ut = Bt(39091),
      Mt = Bt(39103);
    const it = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class Wt {
      constructor(tt, rt) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new Lt.e, this._volumeMultiplier.setMultiplierType("globalVolume", rt), this._howl = (0, gt.countDecodesAs)(new St.Howl({
          src: [...(0, kt.v)(tt).src],
          pool: 15
        }), "sound")
      }
      play() {
        const tt = this._howl.play(Nt.e);
        (0, Nt.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), tt);
        const rt = {
          stop: () => {
            var Bt;
            return null === (Bt = this.liveHowl()) || void 0 === Bt || Bt.stop(tt), rt
          },
          fade: (Bt, kt, St) => {
            var Nt;
            return null === (Nt = this.liveHowl()) || void 0 === Nt || Nt.fade(Bt, kt, St, tt), rt
          },
          rate: Bt => {
            var kt;
            return null === (kt = this.liveHowl()) || void 0 === kt || kt.rate(Bt, tt), rt
          },
          setRelativeVolume: Bt => {
            if (Bt > 1) throw new Error("Volume should be <= 1");
            const kt = Dt.e.get("soundOnFromAd") ? Bt : 0,
              St = this.liveHowl();
            return St && (0, Nt.f)(St, Math.min(1, kt * this._volumeMultiplier.getTotalMultipliedVal()), tt), rt
          }
        };
        return rt
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Nt.i)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(tt) {
        this._volumeMultiplier.setMultiplierType("globalVolume", tt), this._howl.volume(tt)
      }
    }
    const ft = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Yt.g.subscribe("appManagerUpdated|soundVolume", (tt => {
          for (const rt of Object.values(this.stereoSounds)) rt.setGlobalVolume(tt)
        }))
      }
      play(tt, rt) {
        const Bt = this.loadSound(this.stereoSounds, tt).play();
        return Bt.setRelativeVolume(rt), Bt
      }
      preload(tt) {
        const rt = (0, kt.q)(tt) ? [tt] : (0, kt.y)(tt);
        if (0 === rt.length) throw new Error(`Invalid sound name ${tt} (no sound has it or starts with it)`);
        for (const Bt of rt) this.loadSound(this.stereoSounds, Bt)
      }
      preloadAtIdle(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nt.c;
        const Bt = tt.filter((tt => !this.idlePreloads.has(tt)));
        for (const St of Bt) this.idlePreloads.add(St);
        const kt = this.idlePreloadGeneration;
        (0, xt.c)(Bt, {
          ...rt,
          PB: () => kt !== this.idlePreloadGeneration,
          fetchFile: tt => {
            this.idlePreloads.delete(tt);
            try {
              return this.preload(tt), Promise.resolve()
            } catch (rt) {
              return Promise.reject(rt)
            }
          }
        })
      }
      loadSound(tt, rt) {
        const Bt = tt[rt];
        if (Bt) return Bt;
        const St = this.makeSound(tt, rt);
        for (const gt of null !== (Nt = (0, kt.t)(rt)) && void 0 !== Nt ? Nt : []) {
          var Nt;
          tt[gt] || this.makeSound(tt, gt)
        }
        return St
      }
      makeSound(tt, rt) {
        (0, Ut.c)(rt);
        const Bt = new Wt(rt, Dt.e.get("soundVolume"));
        return tt[rt] = Bt, Bt
      }
      freeSoundsAfterGame() {
        (0, Mt.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [tt, rt] of Object.entries(this.stereoSounds)) !dt.b.has((0, kt.k)(tt)) && rt.loaded() && (rt.unloadOnceIdle(), delete this.stereoSounds[tt])
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);