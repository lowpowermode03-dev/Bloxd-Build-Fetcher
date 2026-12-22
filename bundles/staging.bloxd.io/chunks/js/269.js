export const id = 269;
export const ids = [268, 269];
export const modules = {
  54601: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      CharacterPreview: () => zI
    });
    var AI = eI(1309),
      XI = eI.n(AI),
      aI = eI(73),
      KI = eI(5594),
      SI = eI(757),
      fI = eI(4503),
      GI = eI(4388),
      uI = eI(39272),
      yI = eI(5553),
      TI = eI(4409),
      HI = eI(1584),
      vI = eI(4382),
      cI = eI(4395),
      JI = eI(38831),
      BI = eI(1336);

    function hI(II, LI, eI, AI) {
      let {
        framing: XI,
        owner: aI
      } = eI;
      try {
        (0, HI.logClientErrorFromEveryPage)(LI, {
          site: "characterPreview",
          step: II,
          framing: XI,
          owner: aI,
          client: uI.h.client(),
          ...null === AI || void 0 === AI ? void 0 : AI()
        })
      } catch (KI) {
        console.warn("Failed to log the character preview's failure", KI)
      }
    }
    const pI = new Set;
    const zI = (0, aI.memo)((0, aI.forwardRef)((function(II, LI) {
      let {
        onReady: eI,
        onDrawn: AI,
        onLateDrawn: HI,
        onSetupFailed: zI,
        owner: dI = "other",
        framing: CI = "player",
        forcedCosmetics: wI,
        py: mI,
        emotePlaySeq: UI,
        turntableFromYaw: sI = null,
        nametag: WI,
        loadingCover: FI = !0,
        loadingOutfit: lI,
        zoom: nI,
        still: DI = !1,
        IS: OI = !1
      } = II;
      const MI = (0, aI.useRef)(null),
        {
          width: NI,
          height: ZI
        } = (0, KI.c)(MI),
        jI = (0, aI.useRef)(null),
        QI = (0, aI.useRef)({}),
        iI = (0, aI.useRef)({}),
        [VI, EI] = (0, aI.useState)(0),
        xI = (0, aI.useRef)(0),
        YI = VI > 0,
        rI = (0, aI.useRef)(eI);
      rI.current = eI;
      const RI = (0, aI.useRef)(AI);
      RI.current = AI;
      const qI = (0, aI.useRef)(HI);
      qI.current = HI;
      const tI = (0, aI.useRef)(zI);
      tI.current = zI;
      const gI = (0, aI.useRef)(null),
        PI = (0, aI.useRef)(!1),
        bI = (0, aI.useRef)(WI);
      bI.current = WI;
      const kI = (0, aI.useRef)(nI);
      kI.current = nI;
      const oI = (0, aI.useRef)(nI),
        IL = (0, aI.useRef)(0),
        LL = (0, aI.useRef)(!1),
        [eL, AL] = (0, aI.useState)(!0),
        XL = (0, aI.useRef)(!0),
        aL = (0, aI.useCallback)((II => {
          XL.current = II, AL(II)
        }), []),
        KL = FI && eL,
        [SL, fL] = (0, aI.useState)(KL),
        [GL, uL] = (0, aI.useState)(!1);
      SL !== KL && (fL(KL), uL(!KL && FI));
      const yL = (0, aI.useCallback)((() => {
          uL(!1)
        }), []),
        [TL, HL] = (0, aI.useState)(),
        vL = Object.keys(QI.current).length > 0 ? QI.current : null !== lI && void 0 !== lI ? lI : {},
        cL = null !== TL && void 0 !== TL ? TL : (0, cI.r)(vL, wI),
        JL = (0, aI.useRef)({
          framing: CI,
          owner: dI
        }),
        BL = (0, aI.useCallback)((() => {
          const II = jI.current,
            LI = Boolean(RI.current) && !PI.current,
            eI = XL.current;
          if (!II || !LI && !eI || !LL.current) return;
          const AI = {};
          gI.current = AI, queueMicrotask((() => {
            if (gI.current !== AI) return;
            eI && jI.current === II && HL((0, cI.r)(QI.current, iI.current));
            const XI = Promise.all(SI.r.map((LI => II.untilDrawn(LI)))),
              aI = XI.then((() => function(II) {
                var LI;
                const eI = null === (LI = II.untilShown) || void 0 === LI ? void 0 : LI.call(II);
                return eI ? new Promise((II => {
                  const LI = setTimeout(II, 1e4);
                  eI.finally((() => {
                    clearTimeout(LI), II()
                  }))
                })) : Promise.resolve()
              }(II))).then((() => {
                var LI;
                return !(null !== (LI = II.cantDraw) && void 0 !== LI && LI.call(II))
              }), (LI => (console.error("Failed to draw the character preview", LI), jI.current === II && gI.current === AI && II.isReady() && hI("draw", LI, JL.current), !1))),
              KI = new Promise((II => {
                setTimeout((() => {
                  II("capped")
                }), 1e4)
              })),
              fI = XI.then((() => "ended"), (() => "ended"));
            Promise.race([fI, KI]).then((II => "capped" === II ? II : aI)).then((XI => {
              if (jI.current !== II || gI.current !== AI) return;
              eI && XL.current && aL(!1);
              const KI = RI.current;
              LI && !PI.current && KI && (PI.current = !0, "capped" === XI ? function(II, LI, eI, AI, XI) {
                pI.has(eI.owner) || (pI.add(eI.owner), hI("unfinished", new Error("the character preview hadn't drawn after 10000 ms"), eI, (() => {
                  var LI;
                  return {
                    ...null === (LI = II.drawWaitState) || void 0 === LI ? void 0 : LI.call(II),
                    ...(0, JI.deviceLogFields)()
                  }
                }))), AI(!1), LI.then((II => {
                  II && XI()
                }))
              }(II, aI, JL.current, KI, (() => {
                var LI;
                jI.current === II && gI.current === AI && II.isReady() && (null === (LI = qI.current) || void 0 === LI || LI.call(qI))
              })) : KI(XI))
            }))
          }))
        }), [aL]);
      return (0, aI.useImperativeHandle)(LI, (() => {
        const II = (II, LI) => {
          var eI;
          (QI.current[II] = LI, null !== wI && void 0 !== wI && wI[II]) || (null === (eI = jI.current) || void 0 === eI || eI.setCosmetic(II, LI), BL())
        };
        return {
          updateCosmetic: II,
          setAllCosmetics(LI) {
            for (const AI of SI.r) {
              var eI;
              II(AI, null !== (eI = LI[AI]) && void 0 !== eI ? eI : (0, fI.c)(AI))
            }
          },
          isReady() {
            var II, LI;
            return null !== (II = null === (LI = jI.current) || void 0 === LI ? void 0 : LI.isReady()) && void 0 !== II && II
          },
          resetCamera() {
            var II;
            null === (II = jI.current) || void 0 === II || II.resetCamera()
          },
          setOrbit(II) {
            var LI;
            null === (LI = jI.current) || void 0 === LI || LI.setOrbit(II)
          },
          turnCamera(II) {
            var LI;
            const eI = GI.b[CI];
            null === (LI = jI.current) || void 0 === LI || LI.setOrbit({
              ...eI,
              yaw: eI.yaw + II
            })
          },
          async ensureReadyForCapture(II) {
            var LI;
            await (null === (LI = jI.current) || void 0 === LI ? void 0 : LI.untilDrawn(II))
          },
          getDevTools() {
            var II;
            return null !== (II = jI.current) && void 0 !== II && II.isReady() ? jI.current.dev : null
          },
          hideNametag() {
            var II;
            return IL.current++, null === (II = jI.current) || void 0 === II || II.setNametag(null), () => {
              var II, LI;
              (IL.current--, 0 === IL.current) && (null === (II = jI.current) || void 0 === II || II.setNametag(null !== (LI = bI.current) && void 0 !== LI ? LI : null))
            }
          }
        }
      }), [wI, CI, BL]), (0, aI.useEffect)((() => {
        const II = yI.b.register(dI);
        let LI = !0;
        return (() => {
          const II = uI.h.openCharacter(MI.current, CI);
          jI.current = II, iI.current = {}, EI(0), II.ready.then((() => {
            LI && jI.current === II && (xI.current++, EI(xI.current), oI.current = kI.current, void 0 !== kI.current && II.setZoom(kI.current), rI.current())
          })).catch((eI => {
            var AI;
            (console.error("Failed to set up the character preview", eI), LI && jI.current === II) && (aL(!1), hI("setup", eI, JL.current), null === (AI = tI.current) || void 0 === AI || AI.call(tI))
          }))
        })(), () => {
          LI = !1, II();
          jI.current.close(), jI.current = null
        }
      }), []), (0, aI.useEffect)((() => {
        jI.current.setStill(DI)
      }), [DI]), (0, aI.useEffect)((() => {
        NI <= 0 || ZI <= 0 || jI.current.resize(NI, ZI)
      }), [NI, ZI]), (0, aI.useEffect)((() => {
        if (!YI || oI.current === nI) return;
        oI.current = nI;
        const II = jI.current;
        void 0 === nI ? (II.resetCamera(), II.setOrbit(GI.b[CI])) : II.setZoom(nI)
      }), [nI, YI, CI]), (0, aI.useEffect)((() => {
        if (0 === VI) return;
        const II = iI.current;
        for (const LI of SI.r) {
          const eI = null === wI || void 0 === wI ? void 0 : wI[LI],
            AI = II[LI];
          eI && eI !== AI ? jI.current.setCosmetic(LI, eI) : !eI && AI && QI.current[LI] && jI.current.setCosmetic(LI, QI.current[LI])
        }
        iI.current = {
          ...wI
        }, LL.current = !0, BL()
      }), [wI, VI, BL]), (0, aI.useEffect)((() => {
        YI && jI.current.playEmote(null !== mI && void 0 !== mI ? mI : null)
      }), [mI, UI, YI]), (0, aI.useEffect)((() => {
        YI && jI.current.showScene(OI)
      }), [OI, YI]), (0, aI.useEffect)((() => {
        YI && 0 === IL.current && jI.current.setNametag(null !== WI && void 0 !== WI ? WI : null)
      }), [WI, YI]), (0, aI.useEffect)((() => {
        if (!GL) return;
        const II = window.setTimeout(yL, 500);
        return () => {
          window.clearTimeout(II)
        }
      }), [GL, yL]), (0, aI.useEffect)((() => {
        if (!YI || null === sI || KL) return;
        const II = jI.current,
          {
            pitch: LI,
            radius: eI
          } = GI.b[CI];
        if (II.setOrbit({
            yaw: (0, cI.l)(sI),
            pitch: LI,
            radius: eI
          }), (0, TI.e)()) return () => {
          jI.current === II && II.resetCamera()
        };
        const AI = performance.now();
        let XI = 0;
        const aI = KI => {
          jI.current === II && (II.setOrbit({
            yaw: sI + (KI - AI) / 6e3 * 2 * Math.PI,
            pitch: LI,
            radius: eI
          }), XI = requestAnimationFrame(aI))
        };
        return XI = requestAnimationFrame(aI), () => {
          cancelAnimationFrame(XI), jI.current === II && II.resetCamera()
        }
      }), [YI, sI, KL]), (0, BI.jsx)("div", {
        className: XI()("CharCustomisationPreview", {
          CharCustomisationPreviewLoading: KL
        }),
        ref: MI,
        children: (KL || GL) && (0, BI.jsx)(vI.f, {
          framing: CI,
          turntableFromYaw: sI,
          zoom: nI,
          outfit: cL,
          leaving: !KL,
          onGone: yL
        })
      })
    })))
  },
  38831: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      deviceLogFields: () => KI
    });
    var AI = eI(3054),
      XI = eI(936);

    function aI(II) {
      return "number" === typeof II && Number.isFinite(II) && II > 0 ? String(II) : "unknown"
    }

    function KI() {
      var II;
      return {
        gpu: null !== (II = (0, XI.B)()) && void 0 !== II ? II : "unknown",
        deviceMemory: aI((0, AI.p)()),
        cores: aI(navigator.hardwareConcurrency)
      }
    }
  },
  39276: (II, LI, eI) => {
    eI.d(LI, {
      c: () => aI,
      g: () => GI
    });
    var AI = eI(1977),
      XI = eI(4388);

    function aI(II) {
      var LI;
      return {
        ...XI.b.store,
        yaw: XI.b.store.yaw + (null !== (LI = AI.c[II].previewYaw) && void 0 !== LI ? LI : 0)
      }
    }

    function KI(II, LI) {
      II instanceof Promise ? II.then(LI).catch((II => {
        console.error("Couldn't open the preview", II)
      })) : LI(II)
    }
    class SI {
      constructor(II) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, KI(II, (II => {
          this.closed ? II.close() : (this.opened = II, null !== this.size && II.resize(this.size.width, this.size.height), null !== this.view && II.show(this.view))
        }))
      }
      show(II) {
        var LI;
        this.view = II, null === (LI = this.opened) || void 0 === LI || LI.show(II)
      }
      resize(II, LI) {
        var eI;
        this.size = {
          width: II,
          height: LI
        }, null === (eI = this.opened) || void 0 === eI || eI.resize(II, LI)
      }
      close() {
        var II;
        this.closed = !0, null === (II = this.opened) || void 0 === II || II.close(), this.opened = null
      }
    }
    class fI {
      constructor(II) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(II).then((II => II.ready)), KI(II, (II => {
          if (this.closed) II.close();
          else {
            this.opened = II, null !== this.size && II.resize(...this.size);
            for (const [LI, eI] of this.cosmetics) II.setCosmetic(LI, eI);
            null !== this.armour && II.setArmour(this.armour), this.still && II.setStill(!0), this.sceneShown && II.showScene(!0), this.parked && II.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var II, LI;
        return null !== (II = null === (LI = this.opened) || void 0 === LI ? void 0 : LI.isReady()) && void 0 !== II && II
      }
      setCosmetic(II, LI) {
        var eI;
        this.cosmetics.set(II, LI), null === (eI = this.opened) || void 0 === eI || eI.setCosmetic(II, LI)
      }
      setNametag(II) {
        var LI;
        null === (LI = this.opened) || void 0 === LI || LI.setNametag(II)
      }
      playEmote(II) {
        var LI;
        null === (LI = this.opened) || void 0 === LI || LI.playEmote(II)
      }
      setArmour(II) {
        var LI;
        this.armour = II, null === (LI = this.opened) || void 0 === LI || LI.setArmour(II)
      }
      showScene(II) {
        var LI;
        this.sceneShown = II, null === (LI = this.opened) || void 0 === LI || LI.showScene(II)
      }
      setParked(II) {
        var LI;
        this.parked = II, null === (LI = this.opened) || void 0 === LI || LI.setParked(II)
      }
      setStill(II) {
        var LI;
        this.still = II, null === (LI = this.opened) || void 0 === LI || LI.setStill(II)
      }
      setOrbit(II) {
        var LI;
        null === (LI = this.opened) || void 0 === LI || LI.setOrbit(II)
      }
      resetCamera() {
        var II;
        null === (II = this.opened) || void 0 === II || II.resetCamera()
      }
      setZoom(II) {
        var LI;
        null === (LI = this.opened) || void 0 === LI || LI.setZoom(II)
      }
      async untilDrawn(II) {
        var LI;
        await this.ready, await (null === (LI = this.opened) || void 0 === LI ? void 0 : LI.untilDrawn(II))
      }
      async untilShown() {
        var II, LI;
        await this.ready, await (null === (II = this.opened) || void 0 === II || null === (LI = II.untilShown) || void 0 === LI ? void 0 : LI.call(II))
      }
      drawWaitState() {
        var II, LI, eI;
        return null === this.opened ? {
          opened: "false"
        } : null !== (II = null === (LI = (eI = this.opened).drawWaitState) || void 0 === LI ? void 0 : LI.call(eI)) && void 0 !== II ? II : {}
      }
      cantDraw() {
        var II, LI, eI;
        return null !== (II = null === (LI = this.opened) || void 0 === LI || null === (eI = LI.cantDraw) || void 0 === eI ? void 0 : eI.call(LI)) && void 0 !== II && II
      }
      resize() {
        for (var II, LI = arguments.length, eI = new Array(LI), AI = 0; AI < LI; AI++) eI[AI] = arguments[AI];
        this.size = eI, null === (II = this.opened) || void 0 === II || II.resize(...eI)
      }
      close() {
        var II;
        this.closed = !0, null === (II = this.opened) || void 0 === II || II.close(), this.opened = null
      }
    }
    const GI = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(II) {
        this.host = II
      }
      setDefaultHost(II) {
        this.makeDefault = II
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
      openMob(II) {
        return new SI(this.current().openMob(II))
      }
      openPet(II) {
        return new SI(this.current().openPet(II))
      }
      openMobLineup(II) {
        return new SI(this.current().openMobLineup(II))
      }
      client() {
        return this.current().client
      }
      openCharacter(II, LI) {
        return new fI(this.current().openCharacter(II, LI))
      }
    }
  },
  39272: (II, LI, eI) => {
    eI.d(LI, {
      b: () => AI.c,
      e: () => aI,
      h: () => AI.g
    });
    var AI = eI(39276);
    class XI {
      constructor() {
        this.client = "wasm"
      }
      open(II) {
        return eI.e(228).then((() => eI(12922))).then((II => II.loadWasmPreviews())).then((() => {
          const LI = AI.g.hostNow();
          if (LI === this) throw new Error("the wasm client's previews set no host");
          return II(LI)
        }))
      }
      openMob(II) {
        return this.open((LI => LI.openMob(II)))
      }
      openPet(II) {
        return this.open((LI => LI.openPet(II)))
      }
      openMobLineup(II) {
        return this.open((LI => LI.openMobLineup(II)))
      }
      openCharacter(II, LI) {
        return this.open((eI => eI.openCharacter(II, LI)))
      }
    }

    function aI(II) {
      return AI.g.openMobLineup(II)
    }
    AI.g.setDefaultHost((() => new XI))
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);