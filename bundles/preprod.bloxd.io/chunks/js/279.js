export const id = 279;
export const ids = [279, 280];
export const modules = {
  39525: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      GemsBought: () => FZ
    });
    var aZ = QZ(74),
      sZ = QZ(1360),
      GZ = QZ.n(sZ),
      pZ = QZ(1509),
      yZ = QZ(4844),
      rZ = QZ(39528),
      NZ = QZ(7453),
      gZ = QZ(4513),
      IZ = QZ(5440),
      CZ = QZ(3289),
      KZ = QZ(6494),
      vZ = QZ(5191),
      uZ = QZ(4997),
      qZ = QZ(4988),
      zZ = QZ(5002),
      hZ = QZ(1395);
    const oZ = (0, aZ.forwardRef)((function(ZZ, fZ) {
        var QZ, aZ;
        let {
          counting: sZ
        } = ZZ;
        const GZ = null !== (QZ = null === (aZ = (0, uZ.i)(qZ.premiumCurrencyWalletStore, !1).data) || void 0 === aZ ? void 0 : aZ.balance) && void 0 !== QZ ? QZ : null,
          pZ = (0, zZ.l)(zZ.d, null !== GZ && void 0 !== GZ ? GZ : 0, sZ);
        return (0, hZ.jsx)("div", {
          ref: fZ,
          className: "GemsBoughtWallet",
          children: (0, hZ.jsx)(gZ.f, {
            className: "PremiumCurrencyAmountBalance",
            amount: null === GZ ? null : pZ
          })
        })
      })),
      nZ = 520,
      JZ = 220,
      cZ = 100;

    function bZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      try {
        const aZ = rZ.soundManager.play(ZZ, fZ);
        1 !== QZ && aZ.rate(QZ)
      } catch (aZ) {
        console.warn("[gems-bought] a sound failed to play", aZ)
      }
    }

    function AZ(ZZ) {
      const fZ = ZZ.getBoundingClientRect();
      if (0 === fZ.width || 0 === fZ.height) return !1;
      for (const QZ of document.elementsFromPoint(fZ.left + fZ.width / 2, fZ.top + fZ.height / 2))
        if (null === QZ.closest(".GemsBoughtScreen")) {
          if (ZZ.contains(QZ)) return !0;
          if (!SZ(QZ)) return !1
        } return !1
    }
    const WZ = .9;

    function SZ(ZZ) {
      return !(ZZ instanceof HTMLImageElement || ZZ instanceof HTMLCanvasElement || ZZ instanceof HTMLVideoElement || ZZ instanceof HTMLIFrameElement || ZZ instanceof SVGElement) && [null, "::before", "::after"].every((fZ => function(ZZ) {
        var fZ;
        if ("none" !== ZZ.backgroundImage) return !1;
        const QZ = null === (fZ = /rgba?\(([^)]*)\)/.exec(ZZ.backgroundColor)) || void 0 === fZ ? void 0 : fZ[1].split(/[\s,/]+/).filter(Boolean)[3];
        return "transparent" === ZZ.backgroundColor || void 0 !== QZ && Number(QZ) < WZ
      }(getComputedStyle(ZZ, fZ))))
    }

    function LZ(ZZ) {
      let {
        flight: fZ,
        count: QZ,
        total: sZ,
        endAfterMs: GZ = cZ,
        takeHeld: pZ,
        onDone: yZ
      } = ZZ;
      const rZ = (0, aZ.useRef)([]),
        NZ = (0, aZ.useRef)(yZ);
      NZ.current = yZ;
      const IZ = (0, aZ.useRef)(pZ);
      IZ.current = pZ;
      const CZ = (0, aZ.useRef)(null);
      return (0, aZ.useEffect)((() => {
        if (null === fZ) return;
        const {
          landing: ZZ,
          fromX: aZ,
          fromY: pZ
        } = fZ, yZ = ZZ.getBoundingClientRect(), gZ = yZ.left + yZ.width / 2, KZ = yZ.top + yZ.height / 2, vZ = null === CZ.current;
        CZ.current ??= IZ.current();
        const uZ = CZ.current > 0 ? CZ.current : sZ,
          qZ = Math.floor(uZ / QZ);
        let hZ, oZ = uZ;
        zZ.f.addInFlight(zZ.d, vZ ? uZ - CZ.current : uZ);
        const cZ = rZ.current.slice(0, QZ).map(((fZ, sZ) => {
          const yZ = (120 * sZ / Math.max(1, QZ - 1) - 150) * Math.PI / 180,
            rZ = 70 + 37 * sZ % 41,
            IZ = aZ + Math.cos(yZ) * rZ,
            CZ = pZ + Math.sin(yZ) * rZ,
            vZ = sZ === QZ - 1,
            uZ = fZ.animate([{
              transform: `translate(${aZ}px, ${pZ}px) scale(0.6)`,
              opacity: 0,
              easing: "ease-out"
            }, {
              transform: `translate(${IZ}px, ${CZ}px) scale(1.15)`,
              opacity: 1,
              offset: .18,
              easing: "ease-out"
            }, {
              transform: `translate(${IZ}px, ${CZ+4}px) scale(1)`,
              opacity: 1,
              offset: .4,
              easing: "cubic-bezier(0.55, 0, 1, 0.45)"
            }, {
              transform: `translate(${gZ}px, ${KZ}px) scale(0.55)`,
              opacity: 1
            }], {
              duration: nZ,
              delay: QZ > 1 ? JZ * sZ / (QZ - 1) : 0,
              fill: "both"
            });
          return uZ.onfinish = () => {
            fZ.style.visibility = "hidden";
            const aZ = vZ ? oZ : qZ;
            oZ -= aZ, zZ.f.addInFlight(zZ.d, -aZ), ZZ.animate([{
              scale: vZ ? "1.22" : "1.12"
            }, {
              scale: "1"
            }], {
              duration: vZ ? 380 : 140,
              easing: "ease-out"
            }), bZ(vZ ? "rpgHandleCoins1" : "pickUp", vZ ? .45 : .3, vZ ? 1 : 1 + .5 * sZ / Math.max(1, QZ - 1)), vZ && (hZ = setTimeout((() => {
              NZ.current()
            }), GZ))
          }, uZ
        }));
        return () => {
          clearTimeout(hZ);
          for (const ZZ of cZ) ZZ.onfinish = null, ZZ.cancel();
          zZ.f.addInFlight(zZ.d, -oZ)
        }
      }), [fZ, QZ, sZ, GZ]), (0, hZ.jsx)(hZ.Fragment, {
        children: Array.from({
          length: QZ
        }, ((ZZ, fZ) => (0, hZ.jsx)("div", {
          ref: ZZ => {
            rZ.current[fZ] = ZZ
          },
          className: "GemsBoughtFlyingGem",
          children: (0, hZ.jsx)(gZ.g, {})
        }, fZ)))
      })
    }
    var eZ = QZ(5184);
    const MZ = 2600,
      XZ = 1900,
      dZ = 260,
      EZ = 600,
      tZ = 600,
      iZ = 600,
      HZ = new Set(["Escape", "Enter", " "]),
      PZ = 240,
      UZ = 250,
      kZ = 580,
      VZ = 920,
      DZ = 1200,
      YZ = [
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
      OZ = [{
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

    function FZ(ZZ) {
      var fZ;
      let {
        bought: QZ
      } = ZZ;
      const {
        t: sZ
      } = (0, pZ.J)(), [uZ, qZ] = (0, aZ.useState)("load"), [nZ, JZ] = (0, aZ.useState)(null), [cZ, WZ] = (0, aZ.useState)(!1), [SZ] = (0, aZ.useState)(yZ.b), FZ = (0, aZ.useRef)(null), TZ = (0, aZ.useRef)(null), RZ = (0, aZ.useRef)(uZ);
      RZ.current = uZ;
      const mZ = null !== (fZ = OZ[QZ.tier]) && void 0 !== fZ ? fZ : OZ[0],
        lZ = CZ.e[QZ.tier],
        xZ = QZ.bonus > 0 && null !== QZ.bonusTrack,
        [wZ, jZ] = (0, aZ.useState)(SZ);
      (0, KZ.e)(wZ ? "unseen" : null), (0, aZ.useEffect)((() => {
        const ZZ = setTimeout((() => {
          jZ(!0)
        }), UZ + 100);
        return () => {
          clearTimeout(ZZ)
        }
      }), []);
      const BZ = !SZ && void 0 !== QZ.heldInWallet,
        Zf = (0, aZ.useRef)(null),
        [ff, Qf] = (0, aZ.useState)(!1);

      function af() {
        var ZZ;
        let fZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ("show" !== RZ.current) return;
        const QZ = BZ ? function() {
          for (const ZZ of zZ.f.getLandings(zZ.d))
            if (AZ(ZZ)) return ZZ;
          return null
        }() : null;
        if (BZ && null === QZ && null === Zf.current && !fZ) return WZ(!0), void setTimeout((() => {
          pf.current(!0)
        }));
        const aZ = null !== QZ && void 0 !== QZ ? QZ : BZ ? Zf.current : null,
          sZ = null === (ZZ = FZ.current) || void 0 === ZZ ? void 0 : ZZ.getBoundingClientRect();
        null !== aZ && void 0 !== sZ ? (Qf(null === QZ), JZ({
          landing: aZ,
          fromX: sZ.left + sZ.width / 2,
          fromY: sZ.top + sZ.height / 2
        }), qZ("fly")) : qZ("exit")
      }

      function sf() {
        const ZZ = TZ.current;
        "fly" === RZ.current ? (0, vZ.d)(QZ) : "show" === RZ.current && null !== ZZ && performance.now() - ZZ >= iZ && af()
      }
      const Gf = (0, aZ.useRef)(sf);
      Gf.current = sf;
      const pf = (0, aZ.useRef)(af);
      pf.current = af, (0, aZ.useEffect)((() => {
        const ZZ = document.activeElement;
        ZZ instanceof HTMLElement && !ZZ.matches("input, textarea, [contenteditable]") && ZZ.blur();
        const fZ = ZZ => {
          (HZ.has(ZZ.key) || "Tab" === ZZ.key) && (ZZ.preventDefault(), ZZ.stopImmediatePropagation(), HZ.has(ZZ.key) && !ZZ.repeat && Gf.current())
        };
        return window.addEventListener("keydown", fZ, {
          capture: !0
        }), () => {
          window.removeEventListener("keydown", fZ, {
            capture: !0
          })
        }
      }), []);
      const [yf, rf] = (0, aZ.useState)(!1);
      (0, aZ.useEffect)((() => {
        let ZZ = !0;
        const fZ = () => {
            ZZ && rf(!0)
          },
          QZ = setTimeout(fZ, tZ),
          aZ = FZ.current;
        aZ && aZ.decode().then(fZ, fZ);
        for (const sZ of eZ.c) rZ.soundManager.preload(sZ);
        return () => {
          ZZ = !1, clearTimeout(QZ)
        }
      }), []), (0, aZ.useEffect)((() => {
        yf && wZ && qZ((ZZ => "load" === ZZ ? "show" : ZZ))
      }), [yf, wZ]), (0, aZ.useEffect)((() => {
        if ("show" === uZ) {
          TZ.current = performance.now();
          const ZZ = [setTimeout((() => {
            bZ(mZ.sting, .7)
          }), PZ), setTimeout((() => {
            bZ("exp_collect", .4)
          }), kZ), setTimeout((() => {
            WZ(!0)
          }), DZ), setTimeout((() => {
            xZ && bZ("harp_pling", .35)
          }), VZ), setTimeout((() => {
            BZ && pf.current()
          }), XZ), setTimeout((() => {
            qZ("exit")
          }), MZ)];
          return () => {
            for (const fZ of ZZ) clearTimeout(fZ)
          }
        }
        if ("exit" === uZ) {
          const ZZ = setTimeout((() => {
            (0, vZ.d)(QZ)
          }), SZ ? 0 : dZ);
          return () => {
            clearTimeout(ZZ)
          }
        }
      }), [uZ, mZ, xZ, QZ, SZ, BZ]);
      const Nf = QZ.amount + QZ.bonus;
      return (0, hZ.jsx)(NZ.e, {
        className: "GemsBoughtScreen",
        close: sf,
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "gemsBought",
        closeOnPressBackground: !1,
        escDoesExit: !1,
        children: (0, hZ.jsxs)("div", {
          className: GZ()("GemsBought", `GemsBought_${uZ}`, `GemsBought_tier${QZ.tier}`, {
            GemsBoughtBig: mZ.big,
            GemsBoughtOwnWallet: ff
          }),
          style: {
            "--reachScale": mZ.reach,
            "--stampFrom": mZ.stampFrom
          },
          role: "dialog",
          "aria-modal": "true",
          "aria-label": sZ("gemsBought:label", {
            amount: Nf.toLocaleString()
          }),
          children: [(0, hZ.jsx)("div", {
            className: "GemsBoughtBackdrop",
            onAnimationEnd: ZZ => {
              ZZ.target === ZZ.currentTarget && jZ(!0)
            }
          }), (0, hZ.jsxs)("div", {
            className: "GemsBoughtStage",
            children: [(0, hZ.jsx)("div", {
              className: "GemsBoughtRays"
            }), (0, hZ.jsx)("div", {
              className: "GemsBoughtGlow"
            }), (0, hZ.jsx)("div", {
              className: "GemsBoughtRing"
            }), mZ.big && (0, hZ.jsx)("div", {
              className: "GemsBoughtRing GemsBoughtRingSecond"
            }), (0, hZ.jsx)("div", {
              className: "GemsBoughtShards",
              children: YZ.slice(0, mZ.shards).map(((ZZ, fZ) => {
                let [QZ, aZ] = ZZ;
                return (0, hZ.jsx)("div", {
                  className: "GemsBoughtShard",
                  style: {
                    "--angle": `${QZ}deg`,
                    "--reach": aZ,
                    "--delay": fZ % 4 * 25 + "ms"
                  },
                  children: (0, hZ.jsx)(gZ.g, {})
                }, fZ)
              }))
            }), (0, hZ.jsx)("div", {
              className: "GemsBoughtPileDrop",
              children: (0, hZ.jsx)("img", {
                ref: FZ,
                className: "GemsBoughtPile",
                src: lZ,
                alt: "",
                draggable: !1
              })
            })]
          }), (0, hZ.jsxs)("div", {
            className: "GemsBoughtText",
            children: [(0, hZ.jsx)("div", {
              className: "GemsBoughtTitle SmallTextBold",
              children: sZ("gemsBought:title")
            }), (0, hZ.jsxs)("div", {
              className: "GemsBoughtAmount",
              children: [(0, hZ.jsx)("div", {
                className: "GemsBoughtAmountFlash"
              }), (0, hZ.jsx)(gZ.g, {}), (0, hZ.jsx)("span", {
                children: QZ.amount.toLocaleString()
              })]
            }), (0, hZ.jsx)("div", {
              className: "GemsBoughtName SmallTextBold",
              children: sZ("gemsBought:superGems")
            }), xZ && (0, hZ.jsx)("div", {
              className: "GemsBoughtBonus",
              children: (0, hZ.jsx)(IZ.d, {
                track: QZ.bonusTrack,
                compact: !0,
                kicker: sZ("seasonPass:title"),
                name: sZ("superGemBonuses:bonus", {
                  bonus: QZ.bonus.toLocaleString()
                })
              })
            })]
          }), BZ && (cZ || null !== nZ) && (0, hZ.jsxs)(hZ.Fragment, {
            children: [(0, hZ.jsx)(oZ, {
              ref: Zf,
              counting: ff
            }), (0, hZ.jsx)(LZ, {
              flight: nZ,
              count: mZ.walletGems,
              total: Nf,
              endAfterMs: ff ? EZ : void 0,
              takeHeld: () => (0, vZ.w)(QZ),
              onDone: () => {
                ff ? qZ("exit") : (0, vZ.d)(QZ)
              }
            })]
          }), (0, hZ.jsx)("button", {
            type: "button",
            className: "GemsBoughtTap",
            "data-pad-default-focus": !0,
            "aria-label": sZ("gemsBought:tapToContinue"),
            onClick: sf
          })]
        })
      })
    }
  },
  39528: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      soundManager: () => zZ,
      soundVolumes: () => uZ
    });
    var aZ = QZ(13968),
      sZ = QZ(8451),
      GZ = QZ(13962),
      pZ = QZ(39533),
      yZ = QZ(39577),
      rZ = QZ(23),
      NZ = QZ(20),
      gZ = QZ(39538),
      IZ = QZ(39545),
      CZ = QZ(39554),
      KZ = QZ(39564),
      vZ = QZ(39569);
    const uZ = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class qZ {
      constructor(ZZ, fZ) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new yZ.e, this._volumeMultiplier.setMultiplierType("globalVolume", fZ), this._howl = (0, pZ.countDecodesAs)(new sZ.Howl({
          src: [...(0, aZ.q)(ZZ).src],
          pool: 15
        }), "sound")
      }
      play() {
        const ZZ = this._howl.play(GZ.b);
        (0, GZ.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), ZZ);
        const fZ = {
          stop: () => {
            var QZ;
            return null === (QZ = this.liveHowl()) || void 0 === QZ || QZ.stop(ZZ), fZ
          },
          fade: (QZ, aZ, sZ) => {
            var GZ;
            return null === (GZ = this.liveHowl()) || void 0 === GZ || GZ.fade(QZ, aZ, sZ, ZZ), fZ
          },
          rate: QZ => {
            var aZ;
            return null === (aZ = this.liveHowl()) || void 0 === aZ || aZ.rate(QZ, ZZ), fZ
          },
          setRelativeVolume: QZ => {
            if (QZ > 1) throw new Error("Volume should be <= 1");
            const aZ = NZ.e.get("soundOnFromAd") ? QZ : 0,
              sZ = this.liveHowl();
            return sZ && (0, GZ.f)(sZ, Math.min(1, aZ * this._volumeMultiplier.getTotalMultipliedVal()), ZZ), fZ
          }
        };
        return fZ
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, GZ.g)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(ZZ) {
        this._volumeMultiplier.setMultiplierType("globalVolume", ZZ), this._howl.volume(ZZ)
      }
    }
    const zZ = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, rZ.l.subscribe("appManagerUpdated|soundVolume", (ZZ => {
          for (const fZ of Object.values(this.stereoSounds)) fZ.setGlobalVolume(ZZ)
        }))
      }
      play(ZZ, fZ) {
        const QZ = this.loadSound(this.stereoSounds, ZZ).play();
        return QZ.setRelativeVolume(fZ), QZ
      }
      preload(ZZ) {
        const fZ = (0, aZ.m)(ZZ) ? [ZZ] : (0, aZ.r)(ZZ);
        if (0 === fZ.length) throw new Error(`Invalid sound name ${ZZ} (no sound has it or starts with it)`);
        for (const QZ of fZ) this.loadSound(this.stereoSounds, QZ)
      }
      preloadAtIdle(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CZ.f;
        const QZ = ZZ.filter((ZZ => !this.idlePreloads.has(ZZ)));
        for (const sZ of QZ) this.idlePreloads.add(sZ);
        const aZ = this.idlePreloadGeneration;
        (0, IZ.b)(QZ, {
          ...fZ,
          GZ: () => aZ !== this.idlePreloadGeneration,
          fetchFile: ZZ => {
            this.idlePreloads.delete(ZZ);
            try {
              return this.preload(ZZ), Promise.resolve()
            } catch (fZ) {
              return Promise.reject(fZ)
            }
          }
        })
      }
      loadSound(ZZ, fZ) {
        const QZ = ZZ[fZ];
        if (QZ) return QZ;
        const sZ = this.makeSound(ZZ, fZ);
        for (const pZ of null !== (GZ = (0, aZ.n)(fZ)) && void 0 !== GZ ? GZ : []) {
          var GZ;
          ZZ[pZ] || this.makeSound(ZZ, pZ)
        }
        return sZ
      }
      makeSound(ZZ, fZ) {
        (0, KZ.c)(fZ);
        const QZ = new qZ(fZ, NZ.e.get("soundVolume"));
        return ZZ[fZ] = QZ, QZ
      }
      freeSoundsAfterGame() {
        (0, vZ.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [ZZ, fZ] of Object.entries(this.stereoSounds)) !gZ.d.has((0, aZ.h)(ZZ)) && fZ.loaded() && (fZ.unloadOnceIdle(), delete this.stereoSounds[ZZ])
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);