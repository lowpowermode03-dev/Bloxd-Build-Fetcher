export const id = 269;
export const ids = [268, 269];
export const modules = {
  54394: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      CharacterPreview: () => oV
    });
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(76),
      fV = FV(5753),
      KV = FV(799),
      yV = FV(4661),
      IV = FV(4554),
      dV = FV(39350),
      XV = FV(5705),
      MV = FV(4576),
      LV = FV(1699),
      jV = FV(4552),
      RV = FV(4562),
      eV = FV(38910),
      gV = FV(1444);

    function YV(VV, GV, FV, kV) {
      let {
        framing: iV,
        owner: lV
      } = FV;
      try {
        (0, LV.logClientErrorFromEveryPage)(GV, {
          site: "characterPreview",
          step: VV,
          framing: iV,
          owner: lV,
          client: dV.f.client(),
          ...null === kV || void 0 === kV ? void 0 : kV()
        })
      } catch (fV) {
        console.warn("Failed to log the character preview's failure", fV)
      }
    }
    const wV = new Set;
    const oV = (0, lV.memo)((0, lV.forwardRef)((function(VV, GV) {
      let {
        onReady: FV,
        onDrawn: kV,
        onLateDrawn: LV,
        onSetupFailed: oV,
        owner: OV = "other",
        framing: tV = "player",
        forcedCosmetics: qV,
        Qd: AV,
        emotePlaySeq: TV,
        turntableFromYaw: cV = null,
        nametag: pV,
        loadingCover: aV = !0,
        loadingOutfit: BV,
        zoom: mV,
        still: DV = !1,
        OF: CV = !1
      } = VV;
      const UV = (0, lV.useRef)(null),
        {
          width: JV,
          height: EV
        } = (0, fV.d)(UV),
        uV = (0, lV.useRef)(null),
        rV = (0, lV.useRef)({}),
        ZV = (0, lV.useRef)({}),
        [WV, vV] = (0, lV.useState)(0),
        SV = (0, lV.useRef)(0),
        PV = WV > 0,
        HV = (0, lV.useRef)(FV);
      HV.current = FV;
      const nV = (0, lV.useRef)(kV);
      nV.current = kV;
      const xV = (0, lV.useRef)(LV);
      xV.current = LV;
      const sV = (0, lV.useRef)(oV);
      sV.current = oV;
      const NV = (0, lV.useRef)(null),
        zV = (0, lV.useRef)(!1),
        bV = (0, lV.useRef)(pV);
      bV.current = pV;
      const hV = (0, lV.useRef)(mV);
      hV.current = mV;
      const QV = (0, lV.useRef)(mV),
        VG = (0, lV.useRef)(0),
        GG = (0, lV.useRef)(!1),
        [FG, kG] = (0, lV.useState)(!0),
        iG = (0, lV.useRef)(!0),
        lG = (0, lV.useCallback)((VV => {
          iG.current = VV, kG(VV)
        }), []),
        fG = aV && FG,
        [KG, yG] = (0, lV.useState)(fG),
        [IG, dG] = (0, lV.useState)(!1);
      KG !== fG && (yG(fG), dG(!fG && aV));
      const XG = (0, lV.useCallback)((() => {
          dG(!1)
        }), []),
        [MG, LG] = (0, lV.useState)(),
        jG = Object.keys(rV.current).length > 0 ? rV.current : null !== BV && void 0 !== BV ? BV : {},
        RG = null !== MG && void 0 !== MG ? MG : (0, RV.r)(jG, qV),
        eG = (0, lV.useRef)({
          framing: tV,
          owner: OV
        }),
        gG = (0, lV.useCallback)((() => {
          const VV = uV.current,
            GV = Boolean(nV.current) && !zV.current,
            FV = iG.current;
          if (!VV || !GV && !FV || !GG.current) return;
          const kV = {};
          NV.current = kV, queueMicrotask((() => {
            if (NV.current !== kV) return;
            FV && uV.current === VV && LG((0, RV.r)(rV.current, ZV.current));
            const iV = Promise.all(KV.p.map((GV => VV.untilDrawn(GV)))),
              lV = iV.then((() => function(VV) {
                var GV;
                const FV = null === (GV = VV.untilShown) || void 0 === GV ? void 0 : GV.call(VV);
                return FV ? new Promise((VV => {
                  const GV = setTimeout(VV, 1e4);
                  FV.finally((() => {
                    clearTimeout(GV), VV()
                  }))
                })) : Promise.resolve()
              }(VV))).then((() => {
                var GV;
                return !(null !== (GV = VV.cantDraw) && void 0 !== GV && GV.call(VV))
              }), (GV => (console.error("Failed to draw the character preview", GV), uV.current === VV && NV.current === kV && VV.isReady() && YV("draw", GV, eG.current), !1))),
              fV = new Promise((VV => {
                setTimeout((() => {
                  VV("capped")
                }), 1e4)
              })),
              yV = iV.then((() => "ended"), (() => "ended"));
            Promise.race([yV, fV]).then((VV => "capped" === VV ? VV : lV)).then((iV => {
              if (uV.current !== VV || NV.current !== kV) return;
              FV && iG.current && lG(!1);
              const fV = nV.current;
              GV && !zV.current && fV && (zV.current = !0, "capped" === iV ? function(VV, GV, FV, kV, iV) {
                wV.has(FV.owner) || (wV.add(FV.owner), YV("unfinished", new Error("the character preview hadn't drawn after 10000 ms"), FV, (() => {
                  var GV;
                  return {
                    ...null === (GV = VV.drawWaitState) || void 0 === GV ? void 0 : GV.call(VV),
                    ...(0, eV.deviceLogFields)()
                  }
                }))), kV(!1), GV.then((VV => {
                  VV && iV()
                }))
              }(VV, lV, eG.current, fV, (() => {
                var GV;
                uV.current === VV && NV.current === kV && VV.isReady() && (null === (GV = xV.current) || void 0 === GV || GV.call(xV))
              })) : fV(iV))
            }))
          }))
        }), [lG]);
      return (0, lV.useImperativeHandle)(GV, (() => {
        const VV = (VV, GV) => {
          var FV;
          (rV.current[VV] = GV, null !== qV && void 0 !== qV && qV[VV]) || (null === (FV = uV.current) || void 0 === FV || FV.setCosmetic(VV, GV), gG())
        };
        return {
          updateCosmetic: VV,
          setAllCosmetics(GV) {
            for (const kV of KV.p) {
              var FV;
              VV(kV, null !== (FV = GV[kV]) && void 0 !== FV ? FV : (0, yV.d)(kV))
            }
          },
          isReady() {
            var VV, GV;
            return null !== (VV = null === (GV = uV.current) || void 0 === GV ? void 0 : GV.isReady()) && void 0 !== VV && VV
          },
          resetCamera() {
            var VV;
            null === (VV = uV.current) || void 0 === VV || VV.resetCamera()
          },
          setOrbit(VV) {
            var GV;
            null === (GV = uV.current) || void 0 === GV || GV.setOrbit(VV)
          },
          turnCamera(VV) {
            var GV;
            const FV = IV.e[tV];
            null === (GV = uV.current) || void 0 === GV || GV.setOrbit({
              ...FV,
              yaw: FV.yaw + VV
            })
          },
          async ensureReadyForCapture(VV) {
            var GV;
            await (null === (GV = uV.current) || void 0 === GV ? void 0 : GV.untilDrawn(VV))
          },
          getDevTools() {
            var VV;
            return null !== (VV = uV.current) && void 0 !== VV && VV.isReady() ? uV.current.dev : null
          },
          hideNametag() {
            var VV;
            return VG.current++, null === (VV = uV.current) || void 0 === VV || VV.setNametag(null), () => {
              var VV, GV;
              (VG.current--, 0 === VG.current) && (null === (VV = uV.current) || void 0 === VV || VV.setNametag(null !== (GV = bV.current) && void 0 !== GV ? GV : null))
            }
          }
        }
      }), [qV, tV, gG]), (0, lV.useEffect)((() => {
        const VV = XV.c.register(OV);
        let GV = !0;
        return (() => {
          const VV = dV.f.openCharacter(UV.current, tV);
          uV.current = VV, ZV.current = {}, vV(0), VV.ready.then((() => {
            GV && uV.current === VV && (SV.current++, vV(SV.current), QV.current = hV.current, void 0 !== hV.current && VV.setZoom(hV.current), HV.current())
          })).catch((FV => {
            var kV;
            (console.error("Failed to set up the character preview", FV), GV && uV.current === VV) && (lG(!1), YV("setup", FV, eG.current), null === (kV = sV.current) || void 0 === kV || kV.call(sV))
          }))
        })(), () => {
          GV = !1, VV();
          uV.current.close(), uV.current = null
        }
      }), []), (0, lV.useEffect)((() => {
        uV.current.setStill(DV)
      }), [DV]), (0, lV.useEffect)((() => {
        JV <= 0 || EV <= 0 || uV.current.resize(JV, EV)
      }), [JV, EV]), (0, lV.useEffect)((() => {
        if (!PV || QV.current === mV) return;
        QV.current = mV;
        const VV = uV.current;
        void 0 === mV ? (VV.resetCamera(), VV.setOrbit(IV.e[tV])) : VV.setZoom(mV)
      }), [mV, PV, tV]), (0, lV.useEffect)((() => {
        if (0 === WV) return;
        const VV = ZV.current;
        for (const GV of KV.p) {
          const FV = null === qV || void 0 === qV ? void 0 : qV[GV],
            kV = VV[GV];
          FV && FV !== kV ? uV.current.setCosmetic(GV, FV) : !FV && kV && rV.current[GV] && uV.current.setCosmetic(GV, rV.current[GV])
        }
        ZV.current = {
          ...qV
        }, GG.current = !0, gG()
      }), [qV, WV, gG]), (0, lV.useEffect)((() => {
        PV && uV.current.playEmote(null !== AV && void 0 !== AV ? AV : null)
      }), [AV, TV, PV]), (0, lV.useEffect)((() => {
        PV && uV.current.showScene(CV)
      }), [CV, PV]), (0, lV.useEffect)((() => {
        PV && 0 === VG.current && uV.current.setNametag(null !== pV && void 0 !== pV ? pV : null)
      }), [pV, PV]), (0, lV.useEffect)((() => {
        if (!IG) return;
        const VV = window.setTimeout(XG, 500);
        return () => {
          window.clearTimeout(VV)
        }
      }), [IG, XG]), (0, lV.useEffect)((() => {
        if (!PV || null === cV || fG) return;
        const VV = uV.current,
          {
            pitch: GV,
            radius: FV
          } = IV.e[tV];
        if (VV.setOrbit({
            yaw: (0, RV.o)(cV),
            pitch: GV,
            radius: FV
          }), (0, MV.e)()) return () => {
          uV.current === VV && VV.resetCamera()
        };
        const kV = performance.now();
        let iV = 0;
        const lV = fV => {
          uV.current === VV && (VV.setOrbit({
            yaw: cV + (fV - kV) / 6e3 * 2 * Math.PI,
            pitch: GV,
            radius: FV
          }), iV = requestAnimationFrame(lV))
        };
        return iV = requestAnimationFrame(lV), () => {
          cancelAnimationFrame(iV), uV.current === VV && VV.resetCamera()
        }
      }), [PV, cV, fG]), (0, gV.jsx)("div", {
        className: iV()("CharCustomisationPreview", {
          CharCustomisationPreviewLoading: fG
        }),
        ref: UV,
        children: (fG || IG) && (0, gV.jsx)(jV.f, {
          framing: tV,
          turntableFromYaw: cV,
          zoom: mV,
          outfit: RG,
          leaving: !fG,
          onGone: XG
        })
      })
    })))
  },
  38910: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      deviceLogFields: () => fV
    });
    var kV = FV(3143),
      iV = FV(989);

    function lV(VV) {
      return "number" === typeof VV && Number.isFinite(VV) && VV > 0 ? String(VV) : "unknown"
    }

    function fV() {
      var VV;
      return {
        gpu: null !== (VV = (0, iV.v)()) && void 0 !== VV ? VV : "unknown",
        deviceMemory: lV((0, kV.n)()),
        cores: lV(navigator.hardwareConcurrency)
      }
    }
  },
  39353: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => lV,
      c: () => IV
    });
    var kV = FV(2099),
      iV = FV(4554);

    function lV(VV) {
      var GV;
      return {
        ...iV.e.store,
        yaw: iV.e.store.yaw + (null !== (GV = kV.b[VV].previewYaw) && void 0 !== GV ? GV : 0)
      }
    }

    function fV(VV, GV) {
      VV instanceof Promise ? VV.then(GV).catch((VV => {
        console.error("Couldn't open the preview", VV)
      })) : GV(VV)
    }
    class KV {
      constructor(VV) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, fV(VV, (VV => {
          this.closed ? VV.close() : (this.opened = VV, null !== this.size && VV.resize(this.size.width, this.size.height), null !== this.view && VV.show(this.view))
        }))
      }
      show(VV) {
        var GV;
        this.view = VV, null === (GV = this.opened) || void 0 === GV || GV.show(VV)
      }
      resize(VV, GV) {
        var FV;
        this.size = {
          width: VV,
          height: GV
        }, null === (FV = this.opened) || void 0 === FV || FV.resize(VV, GV)
      }
      close() {
        var VV;
        this.closed = !0, null === (VV = this.opened) || void 0 === VV || VV.close(), this.opened = null
      }
    }
    class yV {
      constructor(VV) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(VV).then((VV => VV.ready)), fV(VV, (VV => {
          if (this.closed) VV.close();
          else {
            this.opened = VV, null !== this.size && VV.resize(...this.size);
            for (const [GV, FV] of this.cosmetics) VV.setCosmetic(GV, FV);
            null !== this.armour && VV.setArmour(this.armour), this.still && VV.setStill(!0), this.sceneShown && VV.showScene(!0), this.parked && VV.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var VV, GV;
        return null !== (VV = null === (GV = this.opened) || void 0 === GV ? void 0 : GV.isReady()) && void 0 !== VV && VV
      }
      setCosmetic(VV, GV) {
        var FV;
        this.cosmetics.set(VV, GV), null === (FV = this.opened) || void 0 === FV || FV.setCosmetic(VV, GV)
      }
      setNametag(VV) {
        var GV;
        null === (GV = this.opened) || void 0 === GV || GV.setNametag(VV)
      }
      playEmote(VV) {
        var GV;
        null === (GV = this.opened) || void 0 === GV || GV.playEmote(VV)
      }
      setArmour(VV) {
        var GV;
        this.armour = VV, null === (GV = this.opened) || void 0 === GV || GV.setArmour(VV)
      }
      showScene(VV) {
        var GV;
        this.sceneShown = VV, null === (GV = this.opened) || void 0 === GV || GV.showScene(VV)
      }
      setParked(VV) {
        var GV;
        this.parked = VV, null === (GV = this.opened) || void 0 === GV || GV.setParked(VV)
      }
      setStill(VV) {
        var GV;
        this.still = VV, null === (GV = this.opened) || void 0 === GV || GV.setStill(VV)
      }
      setOrbit(VV) {
        var GV;
        null === (GV = this.opened) || void 0 === GV || GV.setOrbit(VV)
      }
      resetCamera() {
        var VV;
        null === (VV = this.opened) || void 0 === VV || VV.resetCamera()
      }
      setZoom(VV) {
        var GV;
        null === (GV = this.opened) || void 0 === GV || GV.setZoom(VV)
      }
      async untilDrawn(VV) {
        var GV;
        await this.ready, await (null === (GV = this.opened) || void 0 === GV ? void 0 : GV.untilDrawn(VV))
      }
      async untilShown() {
        var VV, GV;
        await this.ready, await (null === (VV = this.opened) || void 0 === VV || null === (GV = VV.untilShown) || void 0 === GV ? void 0 : GV.call(VV))
      }
      drawWaitState() {
        var VV, GV, FV;
        return null === this.opened ? {
          opened: "false"
        } : null !== (VV = null === (GV = (FV = this.opened).drawWaitState) || void 0 === GV ? void 0 : GV.call(FV)) && void 0 !== VV ? VV : {}
      }
      cantDraw() {
        var VV, GV, FV;
        return null !== (VV = null === (GV = this.opened) || void 0 === GV || null === (FV = GV.cantDraw) || void 0 === FV ? void 0 : FV.call(GV)) && void 0 !== VV && VV
      }
      resize() {
        for (var VV, GV = arguments.length, FV = new Array(GV), kV = 0; kV < GV; kV++) FV[kV] = arguments[kV];
        this.size = FV, null === (VV = this.opened) || void 0 === VV || VV.resize(...FV)
      }
      close() {
        var VV;
        this.closed = !0, null === (VV = this.opened) || void 0 === VV || VV.close(), this.opened = null
      }
    }
    const IV = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(VV) {
        this.host = VV
      }
      setDefaultHost(VV) {
        this.makeDefault = VV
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
      openMob(VV) {
        return new KV(this.current().openMob(VV))
      }
      openPet(VV) {
        return new KV(this.current().openPet(VV))
      }
      openMobLineup(VV) {
        return new KV(this.current().openMobLineup(VV))
      }
      client() {
        return this.current().client
      }
      openCharacter(VV, GV) {
        return new yV(this.current().openCharacter(VV, GV))
      }
    }
  },
  39350: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => kV.b,
      e: () => lV,
      f: () => kV.c
    });
    var kV = FV(39353);
    class iV {
      constructor() {
        this.client = "wasm"
      }
      open(VV) {
        return FV.e(229).then((() => FV(13140))).then((VV => VV.loadWasmPreviews())).then((() => {
          const GV = kV.c.hostNow();
          if (GV === this) throw new Error("the wasm client's previews set no host");
          return VV(GV)
        }))
      }
      openMob(VV) {
        return this.open((GV => GV.openMob(VV)))
      }
      openPet(VV) {
        return this.open((GV => GV.openPet(VV)))
      }
      openMobLineup(VV) {
        return this.open((GV => GV.openMobLineup(VV)))
      }
      openCharacter(VV, GV) {
        return this.open((FV => FV.openCharacter(VV, GV)))
      }
    }

    function lV(VV) {
      return kV.c.openMobLineup(VV)
    }
    kV.c.setDefaultHost((() => new iV))
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);