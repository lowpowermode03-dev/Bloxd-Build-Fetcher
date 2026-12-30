export const id = 273;
export const ids = [272, 273];
export const modules = {
  55289: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      CharacterPreview: () => Km
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(50),
      Dm = Um(6308),
      Bm = Um(793),
      Pm = Um(5303),
      Lm = Um(3784),
      Fm = Um(40125),
      hm = Um(6264),
      bm = Um(92),
      am = Um(42364),
      km = Um(3805),
      Rm = Um(1607),
      lm = Um(3777),
      Im = Um(3793),
      Nm = Um(39706),
      sm = Um(1361);

    function pm(mm, Hm, Um, dm) {
      let {
        framing: xm,
        owner: Am
      } = Um;
      try {
        (0, Rm.logClientErrorFromEveryPage)(Hm, {
          site: "characterPreview",
          step: mm,
          framing: xm,
          owner: Am,
          client: Fm.h.client(),
          ...null === dm || void 0 === dm ? void 0 : dm()
        })
      } catch (Dm) {
        console.warn("Failed to log the character preview's failure", Dm)
      }
    }
    const Mm = new Set;
    const Km = (0, Am.memo)((0, Am.forwardRef)((function(mm, Hm) {
      let {
        onReady: Um,
        onDrawn: dm,
        onLateDrawn: Rm,
        onSetupFailed: Km,
        owner: Qm = "other",
        framing: qm = "player",
        forcedCosmetics: cm,
        dL: Xm,
        emotePlaySeq: tm,
        turntableFromYaw: jm = null,
        openingTurn: Zm = 0,
        nametag: Cm,
        loadingCover: nm = !0,
        loadingOutfit: om,
        zoom: zm,
        still: Jm = !1,
        xx: um = !1
      } = mm;
      const Tm = (0, Am.useRef)(null),
        {
          width: em,
          height: Sm
        } = (0, Dm.e)(Tm),
        rm = um && !(0, bm.isMobile)() && "desktop" === (0, bm.getPlatformType)() ? am.e : void 0,
        gm = (0, Am.useRef)(null),
        ym = (0, Am.useRef)({}),
        Em = (0, Am.useRef)({}),
        [Vm, Wm] = (0, Am.useState)(0),
        Om = (0, Am.useRef)(0),
        fm = Vm > 0,
        Gm = (0, Am.useRef)(Um);
      Gm.current = Um;
      const wm = (0, Am.useRef)(dm);
      wm.current = dm;
      const Ym = (0, Am.useRef)(Rm);
      Ym.current = Rm;
      const im = (0, Am.useRef)(Km);
      im.current = Km;
      const mH = (0, Am.useRef)(null),
        HH = (0, Am.useRef)(!1),
        UH = (0, Am.useRef)(Cm);
      UH.current = Cm;
      const dH = (0, Am.useRef)(Zm),
        xH = (0, Am.useRef)(zm);
      xH.current = zm;
      const AH = (0, Am.useRef)(zm),
        DH = (0, Am.useRef)(0),
        BH = (0, Am.useRef)(!1),
        [PH, LH] = (0, Am.useState)(!0),
        FH = (0, Am.useRef)(!0),
        hH = (0, Am.useCallback)((mm => {
          FH.current = mm, LH(mm)
        }), []),
        bH = nm && PH,
        [aH, kH] = (0, Am.useState)(bH),
        [RH, lH] = (0, Am.useState)(!1);
      aH !== bH && (kH(bH), lH(!bH && nm));
      const IH = (0, Am.useCallback)((() => {
          lH(!1)
        }), []),
        [NH, sH] = (0, Am.useState)(),
        pH = Object.keys(ym.current).length > 0 ? ym.current : null !== om && void 0 !== om ? om : {},
        MH = null !== NH && void 0 !== NH ? NH : (0, Im.v)(pH, cm),
        KH = (0, Am.useRef)({
          framing: qm,
          owner: Qm
        }),
        QH = (0, Am.useCallback)((() => {
          const mm = gm.current,
            Hm = Boolean(wm.current) && !HH.current,
            Um = FH.current;
          if (!mm || !Hm && !Um || !BH.current) return;
          const dm = {};
          mH.current = dm, queueMicrotask((() => {
            if (mH.current !== dm) return;
            Um && gm.current === mm && sH((0, Im.v)(ym.current, Em.current));
            const xm = Promise.all(Bm.q.map((Hm => mm.untilDrawn(Hm)))),
              Am = xm.then((() => function(mm) {
                var Hm;
                const Um = null === (Hm = mm.untilShown) || void 0 === Hm ? void 0 : Hm.call(mm);
                return Um ? new Promise((mm => {
                  const Hm = setTimeout(mm, 1e4);
                  Um.finally((() => {
                    clearTimeout(Hm), mm()
                  }))
                })) : Promise.resolve()
              }(mm))).then((() => {
                var Hm;
                return !(null !== (Hm = mm.cantDraw) && void 0 !== Hm && Hm.call(mm))
              }), (Hm => (console.error("Failed to draw the character preview", Hm), gm.current === mm && mH.current === dm && mm.isReady() && pm("draw", Hm, KH.current), !1))),
              Dm = new Promise((mm => {
                setTimeout((() => {
                  mm("capped")
                }), 1e4)
              })),
              Pm = xm.then((() => "ended"), (() => "ended"));
            Promise.race([Pm, Dm]).then((mm => "capped" === mm ? mm : Am)).then((xm => {
              if (gm.current !== mm || mH.current !== dm) return;
              Um && FH.current && hH(!1);
              const Dm = wm.current;
              Hm && !HH.current && Dm && (HH.current = !0, "capped" === xm ? function(mm, Hm, Um, dm, xm) {
                Mm.has(Um.owner) || (Mm.add(Um.owner), pm("unfinished", new Error("the character preview hadn't drawn after 10000 ms"), Um, (() => {
                  var Hm;
                  return {
                    ...null === (Hm = mm.drawWaitState) || void 0 === Hm ? void 0 : Hm.call(mm),
                    ...(0, Nm.deviceLogFields)()
                  }
                }))), dm(!1), Hm.then((mm => {
                  mm && xm()
                }))
              }(mm, Am, KH.current, Dm, (() => {
                var Hm;
                gm.current === mm && mH.current === dm && mm.isReady() && (null === (Hm = Ym.current) || void 0 === Hm || Hm.call(Ym))
              })) : Dm(xm))
            }))
          }))
        }), [hH]);
      return (0, Am.useImperativeHandle)(Hm, (() => {
        const mm = (mm, Hm) => {
          var Um;
          (ym.current[mm] = Hm, null !== cm && void 0 !== cm && cm[mm]) || (null === (Um = gm.current) || void 0 === Um || Um.setCosmetic(mm, Hm), QH())
        };
        return {
          updateCosmetic: mm,
          setAllCosmetics(Hm) {
            for (const dm of Bm.q) {
              var Um;
              mm(dm, null !== (Um = Hm[dm]) && void 0 !== Um ? Um : (0, Pm.b)(dm))
            }
          },
          isReady() {
            var mm, Hm;
            return null !== (mm = null === (Hm = gm.current) || void 0 === Hm ? void 0 : Hm.isReady()) && void 0 !== mm && mm
          },
          resetCamera() {
            var mm;
            null === (mm = gm.current) || void 0 === mm || mm.resetCamera()
          },
          setOrbit(mm) {
            var Hm;
            null === (Hm = gm.current) || void 0 === Hm || Hm.setOrbit(mm)
          },
          turnCamera(mm) {
            var Hm;
            const Um = Lm.c[qm];
            null === (Hm = gm.current) || void 0 === Hm || Hm.setOrbit({
              ...Um,
              yaw: Um.yaw + mm
            })
          },
          async ensureReadyForCapture(mm) {
            var Hm;
            await (null === (Hm = gm.current) || void 0 === Hm ? void 0 : Hm.untilDrawn(mm))
          },
          getDevTools() {
            var mm;
            return null !== (mm = gm.current) && void 0 !== mm && mm.isReady() ? gm.current.dev : null
          },
          hideNametag() {
            var mm;
            return DH.current++, null === (mm = gm.current) || void 0 === mm || mm.setNametag(null), () => {
              var mm, Hm;
              (DH.current--, 0 === DH.current) && (null === (mm = gm.current) || void 0 === mm || mm.setNametag(null !== (Hm = UH.current) && void 0 !== Hm ? Hm : null))
            }
          }
        }
      }), [cm, qm, QH]), (0, Am.useEffect)((() => {
        const mm = hm.b.register(Qm);
        let Hm = !0;
        return (() => {
          const mm = Fm.h.openCharacter(Tm.current, qm);
          gm.current = mm, Em.current = {}, Wm(0), mm.ready.then((() => {
            if (Hm && gm.current === mm) {
              if (Om.current++, Wm(Om.current), AH.current = xH.current, void 0 !== xH.current && mm.setZoom(xH.current), 0 !== dH.current) {
                const Hm = Lm.c[qm];
                mm.setOrbit({
                  ...Hm,
                  yaw: Hm.yaw + dH.current
                })
              }
              Gm.current()
            }
          })).catch((Um => {
            var dm;
            (console.error("Failed to set up the character preview", Um), Hm && gm.current === mm) && (hH(!1), pm("setup", Um, KH.current), null === (dm = im.current) || void 0 === dm || dm.call(im))
          }))
        })(), () => {
          Hm = !1, mm();
          gm.current.close(), gm.current = null
        }
      }), []), (0, Am.useEffect)((() => {
        gm.current.setStill(Jm)
      }), [Jm]), (0, Am.useEffect)((() => {
        em <= 0 || Sm <= 0 || gm.current.resize(em, Sm, rm)
      }), [em, Sm, rm]), (0, Am.useEffect)((() => {
        if (!fm || AH.current === zm) return;
        AH.current = zm;
        const mm = gm.current;
        void 0 === zm ? (mm.resetCamera(), mm.setOrbit(Lm.c[qm])) : mm.setZoom(zm)
      }), [zm, fm, qm]), (0, Am.useEffect)((() => {
        if (0 === Vm) return;
        const mm = Em.current;
        for (const Hm of Bm.q) {
          const Um = null === cm || void 0 === cm ? void 0 : cm[Hm],
            dm = mm[Hm];
          Um && Um !== dm ? gm.current.setCosmetic(Hm, Um) : !Um && dm && ym.current[Hm] && gm.current.setCosmetic(Hm, ym.current[Hm])
        }
        Em.current = {
          ...cm
        }, BH.current = !0, QH()
      }), [cm, Vm, QH]), (0, Am.useEffect)((() => {
        fm && gm.current.playEmote(null !== Xm && void 0 !== Xm ? Xm : null)
      }), [Xm, tm, fm]), (0, Am.useEffect)((() => {
        fm && gm.current.showScene(um)
      }), [um, fm]), (0, Am.useEffect)((() => {
        fm && 0 === DH.current && gm.current.setNametag(null !== Cm && void 0 !== Cm ? Cm : null)
      }), [Cm, fm]), (0, Am.useEffect)((() => {
        if (!RH) return;
        const mm = window.setTimeout(IH, 500);
        return () => {
          window.clearTimeout(mm)
        }
      }), [RH, IH]), (0, Am.useEffect)((() => {
        if (!fm || null === jm || bH) return;
        const mm = gm.current,
          {
            pitch: Hm,
            radius: Um
          } = Lm.c[qm];
        if (mm.setOrbit({
            yaw: (0, Im.o)(jm),
            pitch: Hm,
            radius: Um
          }), (0, km.c)()) return () => {
          gm.current === mm && mm.resetCamera()
        };
        const dm = performance.now();
        let xm = 0;
        const Am = Dm => {
          gm.current === mm && (mm.setOrbit({
            yaw: jm + (Dm - dm) / 6e3 * 2 * Math.PI,
            pitch: Hm,
            radius: Um
          }), xm = requestAnimationFrame(Am))
        };
        return xm = requestAnimationFrame(Am), () => {
          cancelAnimationFrame(xm), gm.current === mm && mm.resetCamera()
        }
      }), [fm, jm, bH]), (0, sm.jsx)("div", {
        className: xm()("CharCustomisationPreview", {
          CharCustomisationPreviewLoading: bH
        }),
        ref: Tm,
        children: (bH || RH) && (0, sm.jsx)(lm.h, {
          framing: qm,
          turntableFromYaw: jm,
          openingTurn: dH.current,
          zoom: zm,
          outfit: MH,
          leaving: !bH,
          onGone: IH
        })
      })
    })))
  },
  39706: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      deviceLogFields: () => Dm
    });
    var dm = Um(3280),
      xm = Um(936);

    function Am(mm) {
      return "number" === typeof mm && Number.isFinite(mm) && mm > 0 ? String(mm) : "unknown"
    }

    function Dm() {
      var mm;
      return {
        gpu: null !== (mm = (0, xm.A)()) && void 0 !== mm ? mm : "unknown",
        deviceMemory: Am((0, dm.t)()),
        cores: Am(navigator.hardwareConcurrency)
      }
    }
  },
  40132: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Am,
      h: () => Lm
    });
    var dm = Um(2061),
      xm = Um(3784);

    function Am(mm) {
      var Hm;
      return {
        ...xm.c.store,
        yaw: xm.c.store.yaw + (null !== (Hm = dm.c[mm].previewYaw) && void 0 !== Hm ? Hm : 0)
      }
    }

    function Dm(mm, Hm) {
      mm instanceof Promise ? mm.then(Hm).catch((mm => {
        console.error("Couldn't open the preview", mm)
      })) : Hm(mm)
    }
    class Bm {
      constructor(mm) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Dm(mm, (mm => {
          this.closed ? mm.close() : (this.opened = mm, null !== this.size && mm.resize(this.size.width, this.size.height), null !== this.view && mm.show(this.view))
        }))
      }
      show(mm) {
        var Hm;
        this.view = mm, null === (Hm = this.opened) || void 0 === Hm || Hm.show(mm)
      }
      resize(mm, Hm) {
        var Um;
        this.size = {
          width: mm,
          height: Hm
        }, null === (Um = this.opened) || void 0 === Um || Um.resize(mm, Hm)
      }
      close() {
        var mm;
        this.closed = !0, null === (mm = this.opened) || void 0 === mm || mm.close(), this.opened = null
      }
    }
    class Pm {
      constructor(mm) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(mm).then((mm => mm.ready)), Dm(mm, (mm => {
          if (this.closed) mm.close();
          else {
            this.opened = mm, null !== this.size && mm.resize(...this.size);
            for (const [Hm, Um] of this.cosmetics) mm.setCosmetic(Hm, Um);
            null !== this.armour && mm.setArmour(this.armour), this.still && mm.setStill(!0), this.sceneShown && mm.showScene(!0), this.parked && mm.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var mm, Hm;
        return null !== (mm = null === (Hm = this.opened) || void 0 === Hm ? void 0 : Hm.isReady()) && void 0 !== mm && mm
      }
      setCosmetic(mm, Hm) {
        var Um;
        this.cosmetics.set(mm, Hm), null === (Um = this.opened) || void 0 === Um || Um.setCosmetic(mm, Hm)
      }
      setNametag(mm) {
        var Hm;
        null === (Hm = this.opened) || void 0 === Hm || Hm.setNametag(mm)
      }
      playEmote(mm) {
        var Hm;
        null === (Hm = this.opened) || void 0 === Hm || Hm.playEmote(mm)
      }
      setArmour(mm) {
        var Hm;
        this.armour = mm, null === (Hm = this.opened) || void 0 === Hm || Hm.setArmour(mm)
      }
      showScene(mm) {
        var Hm;
        this.sceneShown = mm, null === (Hm = this.opened) || void 0 === Hm || Hm.showScene(mm)
      }
      setParked(mm) {
        var Hm;
        this.parked = mm, null === (Hm = this.opened) || void 0 === Hm || Hm.setParked(mm)
      }
      setStill(mm) {
        var Hm;
        this.still = mm, null === (Hm = this.opened) || void 0 === Hm || Hm.setStill(mm)
      }
      setOrbit(mm) {
        var Hm;
        null === (Hm = this.opened) || void 0 === Hm || Hm.setOrbit(mm)
      }
      resetCamera() {
        var mm;
        null === (mm = this.opened) || void 0 === mm || mm.resetCamera()
      }
      setZoom(mm) {
        var Hm;
        null === (Hm = this.opened) || void 0 === Hm || Hm.setZoom(mm)
      }
      async untilDrawn(mm) {
        var Hm;
        await this.ready, await (null === (Hm = this.opened) || void 0 === Hm ? void 0 : Hm.untilDrawn(mm))
      }
      async untilShown() {
        var mm, Hm;
        await this.ready, await (null === (mm = this.opened) || void 0 === mm || null === (Hm = mm.untilShown) || void 0 === Hm ? void 0 : Hm.call(mm))
      }
      lastShown() {
        var mm, Hm;
        return null !== (mm = null === (Hm = this.opened) || void 0 === Hm ? void 0 : Hm.lastShown()) && void 0 !== mm ? mm : null
      }
      drawWaitState() {
        var mm, Hm, Um;
        return null === this.opened ? {
          opened: "false"
        } : null !== (mm = null === (Hm = (Um = this.opened).drawWaitState) || void 0 === Hm ? void 0 : Hm.call(Um)) && void 0 !== mm ? mm : {}
      }
      cantDraw() {
        var mm, Hm, Um;
        return null !== (mm = null === (Hm = this.opened) || void 0 === Hm || null === (Um = Hm.cantDraw) || void 0 === Um ? void 0 : Um.call(Hm)) && void 0 !== mm && mm
      }
      resize() {
        for (var mm, Hm = arguments.length, Um = new Array(Hm), dm = 0; dm < Hm; dm++) Um[dm] = arguments[dm];
        this.size = Um, null === (mm = this.opened) || void 0 === mm || mm.resize(...Um)
      }
      close() {
        var mm;
        this.closed = !0, null === (mm = this.opened) || void 0 === mm || mm.close(), this.opened = null
      }
    }
    const Lm = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(mm) {
        this.host = mm
      }
      setDefaultHost(mm) {
        this.makeDefault = mm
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
      openMob(mm) {
        return new Bm(this.current().openMob(mm))
      }
      openPet(mm) {
        return new Bm(this.current().openPet(mm))
      }
      openMobLineup(mm) {
        return new Bm(this.current().openMobLineup(mm))
      }
      client() {
        return this.current().client
      }
      openCharacter(mm, Hm) {
        return new Pm(this.current().openCharacter(mm, Hm))
      }
    }
  },
  40125: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => dm.e,
      e: () => Am,
      h: () => dm.h
    });
    var dm = Um(40132);
    class xm {
      constructor() {
        this.client = "wasm"
      }
      open(mm) {
        return Um.e(234).then((() => Um(13842))).then((mm => mm.loadWasmPreviews())).then((() => {
          const Hm = dm.h.hostNow();
          if (Hm === this) throw new Error("the wasm client's previews set no host");
          return mm(Hm)
        }))
      }
      openMob(mm) {
        return this.open((Hm => Hm.openMob(mm)))
      }
      openPet(mm) {
        return this.open((Hm => Hm.openPet(mm)))
      }
      openMobLineup(mm) {
        return this.open((Hm => Hm.openMobLineup(mm)))
      }
      openCharacter(mm, Hm) {
        return this.open((Um => Um.openCharacter(mm, Hm)))
      }
    }

    function Am(mm) {
      return dm.h.openMobLineup(mm)
    }
    dm.h.setDefaultHost((() => new xm))
  },
  42364: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => dm,
      e: () => xm,
      i: () => Dm
    });
    const dm = 4e5,
      xm = 16e5,
      Am = 2;

    function Dm(mm, Hm, Um) {
      let [xm, Dm] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [mm, Hm], Bm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : dm, Pm = Math.min(Number.isFinite(Um) && Um > 0 ? Um : 1, Am);
      const Lm = Math.max(0, xm, mm) * Math.max(0, Dm, Hm) * Pm * Pm;
      return Lm > Bm && (Pm *= Math.sqrt(Bm / Lm)), [Math.max(1, Math.floor(Math.max(0, mm) * Pm)), Math.max(1, Math.floor(Math.max(0, Hm) * Pm))]
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);