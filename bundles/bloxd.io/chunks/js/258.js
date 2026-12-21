export const id = 258;
export const ids = [257, 258];
export const modules = {
  53942: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      CharacterPreview: () => TE
    });
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(86),
      lE = XE(5680),
      UE = XE(787),
      DE = XE(4586),
      qE = XE(4493),
      CE = XE(38912),
      IE = XE(5632),
      cE = XE(4506),
      LE = XE(1663),
      ME = XE(4491),
      eE = XE(4495),
      AE = XE(38338),
      PE = XE(1412);

    function oE(EE, mE, XE, uE) {
      let {
        framing: OE,
        owner: pE
      } = XE;
      try {
        (0, LE.logClientErrorFromEveryPage)(mE, {
          site: "characterPreview",
          step: EE,
          framing: OE,
          owner: pE,
          client: CE.h.client(),
          ...null === uE || void 0 === uE ? void 0 : uE()
        })
      } catch (lE) {
        console.warn("Failed to log the character preview's failure", lE)
      }
    }
    const JE = new Set;
    const TE = (0, pE.memo)((0, pE.forwardRef)((function(EE, mE) {
      let {
        onReady: XE,
        onDrawn: uE,
        onLateDrawn: LE,
        onSetupFailed: TE,
        owner: yE = "other",
        framing: bE = "player",
        forcedCosmetics: HE,
        WC: hE,
        emotePlaySeq: jE,
        turntableFromYaw: zE = null,
        nametag: QE,
        loadingCover: SE = !0,
        loadingOutfit: iE,
        zoom: sE,
        still: RE = !1,
        TO: BE = !1
      } = EE;
      const fE = (0, pE.useRef)(null),
        {
          width: KE,
          height: gE
        } = (0, lE.d)(fE),
        WE = (0, pE.useRef)(null),
        xE = (0, pE.useRef)({}),
        NE = (0, pE.useRef)({}),
        [FE, wE] = (0, pE.useState)(0),
        GE = (0, pE.useRef)(0),
        vE = FE > 0,
        nE = (0, pE.useRef)(XE);
      nE.current = XE;
      const VE = (0, pE.useRef)(uE);
      VE.current = uE;
      const YE = (0, pE.useRef)(LE);
      YE.current = LE;
      const kE = (0, pE.useRef)(TE);
      kE.current = TE;
      const rE = (0, pE.useRef)(null),
        ZE = (0, pE.useRef)(!1),
        dE = (0, pE.useRef)(QE);
      dE.current = QE;
      const aE = (0, pE.useRef)(sE);
      aE.current = sE;
      const tE = (0, pE.useRef)(sE),
        Em = (0, pE.useRef)(0),
        mm = (0, pE.useRef)(!1),
        [Xm, um] = (0, pE.useState)(!0),
        Om = (0, pE.useRef)(!0),
        pm = (0, pE.useCallback)((EE => {
          Om.current = EE, um(EE)
        }), []),
        lm = SE && Xm,
        [Um, Dm] = (0, pE.useState)(lm),
        [qm, Cm] = (0, pE.useState)(!1);
      Um !== lm && (Dm(lm), Cm(!lm && SE));
      const Im = (0, pE.useCallback)((() => {
          Cm(!1)
        }), []),
        [cm, Lm] = (0, pE.useState)(),
        Mm = Object.keys(xE.current).length > 0 ? xE.current : null !== iE && void 0 !== iE ? iE : {},
        em = null !== cm && void 0 !== cm ? cm : (0, eE.v)(Mm, HE),
        Am = (0, pE.useRef)({
          framing: bE,
          owner: yE
        }),
        Pm = (0, pE.useCallback)((() => {
          const EE = WE.current,
            mE = Boolean(VE.current) && !ZE.current,
            XE = Om.current;
          if (!EE || !mE && !XE || !mm.current) return;
          const uE = {};
          rE.current = uE, queueMicrotask((() => {
            if (rE.current !== uE) return;
            XE && WE.current === EE && Lm((0, eE.v)(xE.current, NE.current));
            const OE = Promise.all(UE.y.map((mE => EE.untilDrawn(mE)))),
              pE = OE.then((() => function(EE) {
                var mE;
                const XE = null === (mE = EE.untilShown) || void 0 === mE ? void 0 : mE.call(EE);
                return XE ? new Promise((EE => {
                  const mE = setTimeout(EE, 1e4);
                  XE.finally((() => {
                    clearTimeout(mE), EE()
                  }))
                })) : Promise.resolve()
              }(EE))).then((() => {
                var mE;
                return !(null !== (mE = EE.cantDraw) && void 0 !== mE && mE.call(EE))
              }), (mE => (console.error("Failed to draw the character preview", mE), WE.current === EE && rE.current === uE && EE.isReady() && oE("draw", mE, Am.current), !1))),
              lE = new Promise((EE => {
                setTimeout((() => {
                  EE("capped")
                }), 1e4)
              })),
              DE = OE.then((() => "ended"), (() => "ended"));
            Promise.race([DE, lE]).then((EE => "capped" === EE ? EE : pE)).then((OE => {
              if (WE.current !== EE || rE.current !== uE) return;
              XE && Om.current && pm(!1);
              const lE = VE.current;
              mE && !ZE.current && lE && (ZE.current = !0, "capped" === OE ? function(EE, mE, XE, uE, OE) {
                JE.has(XE.owner) || (JE.add(XE.owner), oE("unfinished", new Error("the character preview hadn't drawn after 10000 ms"), XE, (() => {
                  var mE;
                  return {
                    ...null === (mE = EE.drawWaitState) || void 0 === mE ? void 0 : mE.call(EE),
                    ...(0, AE.deviceLogFields)()
                  }
                }))), uE(!1), mE.then((EE => {
                  EE && OE()
                }))
              }(EE, pE, Am.current, lE, (() => {
                var mE;
                WE.current === EE && rE.current === uE && EE.isReady() && (null === (mE = YE.current) || void 0 === mE || mE.call(YE))
              })) : lE(OE))
            }))
          }))
        }), [pm]);
      return (0, pE.useImperativeHandle)(mE, (() => {
        const EE = (EE, mE) => {
          var XE;
          (xE.current[EE] = mE, null !== HE && void 0 !== HE && HE[EE]) || (null === (XE = WE.current) || void 0 === XE || XE.setCosmetic(EE, mE), Pm())
        };
        return {
          updateCosmetic: EE,
          setAllCosmetics(mE) {
            for (const uE of UE.y) {
              var XE;
              EE(uE, null !== (XE = mE[uE]) && void 0 !== XE ? XE : (0, DE.d)(uE))
            }
          },
          isReady() {
            var EE, mE;
            return null !== (EE = null === (mE = WE.current) || void 0 === mE ? void 0 : mE.isReady()) && void 0 !== EE && EE
          },
          resetCamera() {
            var EE;
            null === (EE = WE.current) || void 0 === EE || EE.resetCamera()
          },
          setOrbit(EE) {
            var mE;
            null === (mE = WE.current) || void 0 === mE || mE.setOrbit(EE)
          },
          turnCamera(EE) {
            var mE;
            const XE = qE.c[bE];
            null === (mE = WE.current) || void 0 === mE || mE.setOrbit({
              ...XE,
              yaw: XE.yaw + EE
            })
          },
          async ensureReadyForCapture(EE) {
            var mE;
            await (null === (mE = WE.current) || void 0 === mE ? void 0 : mE.untilDrawn(EE))
          },
          getDevTools() {
            var EE;
            return null !== (EE = WE.current) && void 0 !== EE && EE.isReady() ? WE.current.dev : null
          },
          hideNametag() {
            var EE;
            return Em.current++, null === (EE = WE.current) || void 0 === EE || EE.setNametag(null), () => {
              var EE, mE;
              (Em.current--, 0 === Em.current) && (null === (EE = WE.current) || void 0 === EE || EE.setNametag(null !== (mE = dE.current) && void 0 !== mE ? mE : null))
            }
          }
        }
      }), [HE, bE, Pm]), (0, pE.useEffect)((() => {
        const EE = IE.d.register(yE);
        let mE = !0;
        return (() => {
          const EE = CE.h.openCharacter(fE.current, bE);
          WE.current = EE, NE.current = {}, wE(0), EE.ready.then((() => {
            mE && WE.current === EE && (GE.current++, wE(GE.current), tE.current = aE.current, void 0 !== aE.current && EE.setZoom(aE.current), nE.current())
          })).catch((XE => {
            var uE;
            (console.error("Failed to set up the character preview", XE), mE && WE.current === EE) && (pm(!1), oE("setup", XE, Am.current), null === (uE = kE.current) || void 0 === uE || uE.call(kE))
          }))
        })(), () => {
          mE = !1, EE();
          WE.current.close(), WE.current = null
        }
      }), []), (0, pE.useEffect)((() => {
        WE.current.setStill(RE)
      }), [RE]), (0, pE.useEffect)((() => {
        KE <= 0 || gE <= 0 || WE.current.resize(KE, gE)
      }), [KE, gE]), (0, pE.useEffect)((() => {
        if (!vE || tE.current === sE) return;
        tE.current = sE;
        const EE = WE.current;
        void 0 === sE ? (EE.resetCamera(), EE.setOrbit(qE.c[bE])) : EE.setZoom(sE)
      }), [sE, vE, bE]), (0, pE.useEffect)((() => {
        if (0 === FE) return;
        const EE = NE.current;
        for (const mE of UE.y) {
          const XE = null === HE || void 0 === HE ? void 0 : HE[mE],
            uE = EE[mE];
          XE && XE !== uE ? WE.current.setCosmetic(mE, XE) : !XE && uE && xE.current[mE] && WE.current.setCosmetic(mE, xE.current[mE])
        }
        NE.current = {
          ...HE
        }, mm.current = !0, Pm()
      }), [HE, FE, Pm]), (0, pE.useEffect)((() => {
        vE && WE.current.playEmote(null !== hE && void 0 !== hE ? hE : null)
      }), [hE, jE, vE]), (0, pE.useEffect)((() => {
        vE && WE.current.showScene(BE)
      }), [BE, vE]), (0, pE.useEffect)((() => {
        vE && 0 === Em.current && WE.current.setNametag(null !== QE && void 0 !== QE ? QE : null)
      }), [QE, vE]), (0, pE.useEffect)((() => {
        if (!qm) return;
        const EE = window.setTimeout(Im, 500);
        return () => {
          window.clearTimeout(EE)
        }
      }), [qm, Im]), (0, pE.useEffect)((() => {
        if (!vE || null === zE || lm) return;
        const EE = WE.current,
          {
            pitch: mE,
            radius: XE
          } = qE.c[bE];
        if (EE.setOrbit({
            yaw: (0, eE.o)(zE),
            pitch: mE,
            radius: XE
          }), (0, cE.c)()) return () => {
          WE.current === EE && EE.resetCamera()
        };
        const uE = performance.now();
        let OE = 0;
        const pE = lE => {
          WE.current === EE && (EE.setOrbit({
            yaw: zE + (lE - uE) / 6e3 * 2 * Math.PI,
            pitch: mE,
            radius: XE
          }), OE = requestAnimationFrame(pE))
        };
        return OE = requestAnimationFrame(pE), () => {
          cancelAnimationFrame(OE), WE.current === EE && EE.resetCamera()
        }
      }), [vE, zE, lm]), (0, PE.jsx)("div", {
        className: OE()("CharCustomisationPreview", {
          CharCustomisationPreviewLoading: lm
        }),
        ref: fE,
        children: (lm || qm) && (0, PE.jsx)(ME.e, {
          framing: bE,
          turntableFromYaw: zE,
          zoom: sE,
          outfit: em,
          leaving: !lm,
          onGone: Im
        })
      })
    })))
  },
  38338: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      deviceLogFields: () => lE
    });
    var uE = XE(3107),
      OE = XE(981);

    function pE(EE) {
      return "number" === typeof EE && Number.isFinite(EE) && EE > 0 ? String(EE) : "unknown"
    }

    function lE() {
      var EE;
      return {
        gpu: null !== (EE = (0, OE.z)()) && void 0 !== EE ? EE : "unknown",
        deviceMemory: pE((0, uE.q)()),
        cores: pE(navigator.hardwareConcurrency)
      }
    }
  },
  38919: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => pE,
      e: () => qE
    });
    var uE = XE(2093),
      OE = XE(4493);

    function pE(EE) {
      var mE;
      return {
        ...OE.c.store,
        yaw: OE.c.store.yaw + (null !== (mE = uE.d[EE].previewYaw) && void 0 !== mE ? mE : 0)
      }
    }

    function lE(EE, mE) {
      EE instanceof Promise ? EE.then(mE).catch((EE => {
        console.error("Couldn't open the preview", EE)
      })) : mE(EE)
    }
    class UE {
      constructor(EE) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, lE(EE, (EE => {
          this.closed ? EE.close() : (this.opened = EE, null !== this.size && EE.resize(this.size.width, this.size.height), null !== this.view && EE.show(this.view))
        }))
      }
      show(EE) {
        var mE;
        this.view = EE, null === (mE = this.opened) || void 0 === mE || mE.show(EE)
      }
      resize(EE, mE) {
        var XE;
        this.size = {
          width: EE,
          height: mE
        }, null === (XE = this.opened) || void 0 === XE || XE.resize(EE, mE)
      }
      close() {
        var EE;
        this.closed = !0, null === (EE = this.opened) || void 0 === EE || EE.close(), this.opened = null
      }
    }
    class DE {
      constructor(EE) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(EE).then((EE => EE.ready)), lE(EE, (EE => {
          if (this.closed) EE.close();
          else {
            this.opened = EE, null !== this.size && EE.resize(...this.size);
            for (const [mE, XE] of this.cosmetics) EE.setCosmetic(mE, XE);
            null !== this.armour && EE.setArmour(this.armour), this.still && EE.setStill(!0), this.sceneShown && EE.showScene(!0), this.parked && EE.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var EE, mE;
        return null !== (EE = null === (mE = this.opened) || void 0 === mE ? void 0 : mE.isReady()) && void 0 !== EE && EE
      }
      setCosmetic(EE, mE) {
        var XE;
        this.cosmetics.set(EE, mE), null === (XE = this.opened) || void 0 === XE || XE.setCosmetic(EE, mE)
      }
      setNametag(EE) {
        var mE;
        null === (mE = this.opened) || void 0 === mE || mE.setNametag(EE)
      }
      playEmote(EE) {
        var mE;
        null === (mE = this.opened) || void 0 === mE || mE.playEmote(EE)
      }
      setArmour(EE) {
        var mE;
        this.armour = EE, null === (mE = this.opened) || void 0 === mE || mE.setArmour(EE)
      }
      showScene(EE) {
        var mE;
        this.sceneShown = EE, null === (mE = this.opened) || void 0 === mE || mE.showScene(EE)
      }
      setParked(EE) {
        var mE;
        this.parked = EE, null === (mE = this.opened) || void 0 === mE || mE.setParked(EE)
      }
      setStill(EE) {
        var mE;
        this.still = EE, null === (mE = this.opened) || void 0 === mE || mE.setStill(EE)
      }
      setOrbit(EE) {
        var mE;
        null === (mE = this.opened) || void 0 === mE || mE.setOrbit(EE)
      }
      resetCamera() {
        var EE;
        null === (EE = this.opened) || void 0 === EE || EE.resetCamera()
      }
      setZoom(EE) {
        var mE;
        null === (mE = this.opened) || void 0 === mE || mE.setZoom(EE)
      }
      async untilDrawn(EE) {
        var mE;
        await this.ready, await (null === (mE = this.opened) || void 0 === mE ? void 0 : mE.untilDrawn(EE))
      }
      async untilShown() {
        var EE, mE;
        await this.ready, await (null === (EE = this.opened) || void 0 === EE || null === (mE = EE.untilShown) || void 0 === mE ? void 0 : mE.call(EE))
      }
      drawWaitState() {
        var EE, mE, XE;
        return null === this.opened ? {
          opened: "false"
        } : null !== (EE = null === (mE = (XE = this.opened).drawWaitState) || void 0 === mE ? void 0 : mE.call(XE)) && void 0 !== EE ? EE : {}
      }
      cantDraw() {
        var EE, mE, XE;
        return null !== (EE = null === (mE = this.opened) || void 0 === mE || null === (XE = mE.cantDraw) || void 0 === XE ? void 0 : XE.call(mE)) && void 0 !== EE && EE
      }
      resize() {
        for (var EE, mE = arguments.length, XE = new Array(mE), uE = 0; uE < mE; uE++) XE[uE] = arguments[uE];
        this.size = XE, null === (EE = this.opened) || void 0 === EE || EE.resize(...XE)
      }
      close() {
        var EE;
        this.closed = !0, null === (EE = this.opened) || void 0 === EE || EE.close(), this.opened = null
      }
    }
    const qE = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(EE) {
        this.host = EE
      }
      setDefaultHost(EE) {
        this.makeDefault = EE
      }
      hostNow() {
        return this.current()
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(EE) {
        return new UE(this.current().openMob(EE))
      }
      openPet(EE) {
        return new UE(this.current().openPet(EE))
      }
      openMobLineup(EE) {
        return new UE(this.current().openMobLineup(EE))
      }
      client() {
        return this.current().client
      }
      openCharacter(EE, mE) {
        return new DE(this.current().openCharacter(EE, mE))
      }
    }
  },
  38912: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => uE.d,
      g: () => pE,
      h: () => uE.e
    });
    var uE = XE(38919);
    class OE {
      constructor() {
        this.client = "wasm"
      }
      open(EE) {
        return XE.e(218).then((() => XE(12882))).then((EE => EE.loadWasmPreviews())).then((() => {
          const mE = uE.e.hostNow();
          if (mE === this) throw new Error("the wasm client's previews set no host");
          return EE(mE)
        }))
      }
      openMob(EE) {
        return this.open((mE => mE.openMob(EE)))
      }
      openPet(EE) {
        return this.open((mE => mE.openPet(EE)))
      }
      openMobLineup(EE) {
        return this.open((mE => mE.openMobLineup(EE)))
      }
      openCharacter(EE, mE) {
        return this.open((XE => XE.openCharacter(EE, mE)))
      }
    }

    function pE(EE) {
      return uE.e.openMobLineup(EE)
    }
    uE.e.setDefaultHost((() => new OE))
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);