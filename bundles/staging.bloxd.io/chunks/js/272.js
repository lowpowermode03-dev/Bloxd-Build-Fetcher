export const id = 272;
export const ids = [271, 272];
export const modules = {
  55023: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      CharacterPreview: () => cZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(74),
      pZ = QZ(6141),
      yZ = QZ(764),
      rZ = QZ(4940),
      NZ = QZ(4822),
      gZ = QZ(39895),
      IZ = QZ(6104),
      CZ = QZ(116),
      KZ = QZ(42092),
      vZ = QZ(4844),
      uZ = QZ(1621),
      qZ = QZ(4818),
      zZ = QZ(4830),
      hZ = QZ(39482),
      oZ = QZ(1395);

    function nZ(ZZ, fZ, QZ, aZ) {
      let {
        framing: sZ,
        owner: GZ
      } = QZ;
      try {
        (0, uZ.logClientErrorFromEveryPage)(fZ, {
          site: "characterPreview",
          step: ZZ,
          framing: sZ,
          owner: GZ,
          client: gZ.j.client(),
          ...null === aZ || void 0 === aZ ? void 0 : aZ()
        })
      } catch (pZ) {
        console.warn("Failed to log the character preview's failure", pZ)
      }
    }
    const JZ = new Set;
    const cZ = (0, GZ.memo)((0, GZ.forwardRef)((function(ZZ, fZ) {
      let {
        onReady: QZ,
        onDrawn: aZ,
        onLateDrawn: uZ,
        onSetupFailed: cZ,
        owner: bZ = "other",
        framing: AZ = "player",
        forcedCosmetics: WZ,
        Xy: SZ,
        emotePlaySeq: LZ,
        turntableFromYaw: eZ = null,
        openingTurn: MZ = 0,
        nametag: XZ,
        loadingCover: dZ = !0,
        loadingOutfit: EZ,
        zoom: tZ,
        still: iZ = !1,
        ip: HZ = !1
      } = ZZ;
      const PZ = (0, GZ.useRef)(null),
        {
          width: UZ,
          height: kZ
        } = (0, pZ.b)(PZ),
        VZ = HZ && !(0, CZ.isMobile)() && "desktop" === (0, CZ.getPlatformType)() ? KZ.h : void 0,
        DZ = (0, GZ.useRef)(null),
        YZ = (0, GZ.useRef)({}),
        OZ = (0, GZ.useRef)({}),
        [FZ, TZ] = (0, GZ.useState)(0),
        RZ = (0, GZ.useRef)(0),
        mZ = FZ > 0,
        lZ = (0, GZ.useRef)(QZ);
      lZ.current = QZ;
      const xZ = (0, GZ.useRef)(aZ);
      xZ.current = aZ;
      const wZ = (0, GZ.useRef)(uZ);
      wZ.current = uZ;
      const jZ = (0, GZ.useRef)(cZ);
      jZ.current = cZ;
      const BZ = (0, GZ.useRef)(null),
        Zf = (0, GZ.useRef)(!1),
        ff = (0, GZ.useRef)(XZ);
      ff.current = XZ;
      const Qf = (0, GZ.useRef)(MZ),
        af = (0, GZ.useRef)(tZ);
      af.current = tZ;
      const sf = (0, GZ.useRef)(tZ),
        Gf = (0, GZ.useRef)(0),
        pf = (0, GZ.useRef)(!1),
        [yf, rf] = (0, GZ.useState)(!0),
        Nf = (0, GZ.useRef)(!0),
        gf = (0, GZ.useCallback)((ZZ => {
          Nf.current = ZZ, rf(ZZ)
        }), []),
        If = dZ && yf,
        [Cf, Kf] = (0, GZ.useState)(If),
        [vf, uf] = (0, GZ.useState)(!1);
      Cf !== If && (Kf(If), uf(!If && dZ));
      const qf = (0, GZ.useCallback)((() => {
          uf(!1)
        }), []),
        [zf, hf] = (0, GZ.useState)(),
        of = Object.keys(YZ.current).length > 0 ? YZ.current : null !== EZ && void 0 !== EZ ? EZ : {},
        nf = null !== zf && void 0 !== zf ? zf : (0, zZ.v)(of, WZ),
        Jf = (0, GZ.useRef)({
          framing: AZ,
          owner: bZ
        }),
        bf = (0, GZ.useCallback)((() => {
          const ZZ = DZ.current,
            fZ = Boolean(xZ.current) && !Zf.current,
            QZ = Nf.current;
          if (!ZZ || !fZ && !QZ || !pf.current) return;
          const aZ = {};
          BZ.current = aZ, queueMicrotask((() => {
            if (BZ.current !== aZ) return;
            QZ && DZ.current === ZZ && hf((0, zZ.v)(YZ.current, OZ.current));
            const sZ = Promise.all(yZ.p.map((fZ => ZZ.untilDrawn(fZ)))),
              GZ = sZ.then((() => function(ZZ) {
                var fZ;
                const QZ = null === (fZ = ZZ.untilShown) || void 0 === fZ ? void 0 : fZ.call(ZZ);
                return QZ ? new Promise((ZZ => {
                  const fZ = setTimeout(ZZ, 1e4);
                  QZ.finally((() => {
                    clearTimeout(fZ), ZZ()
                  }))
                })) : Promise.resolve()
              }(ZZ))).then((() => {
                var fZ;
                return !(null !== (fZ = ZZ.cantDraw) && void 0 !== fZ && fZ.call(ZZ))
              }), (fZ => (console.error("Failed to draw the character preview", fZ), DZ.current === ZZ && BZ.current === aZ && ZZ.isReady() && nZ("draw", fZ, Jf.current), !1))),
              pZ = new Promise((ZZ => {
                setTimeout((() => {
                  ZZ("capped")
                }), 1e4)
              })),
              rZ = sZ.then((() => "ended"), (() => "ended"));
            Promise.race([rZ, pZ]).then((ZZ => "capped" === ZZ ? ZZ : GZ)).then((sZ => {
              if (DZ.current !== ZZ || BZ.current !== aZ) return;
              QZ && Nf.current && gf(!1);
              const pZ = xZ.current;
              fZ && !Zf.current && pZ && (Zf.current = !0, "capped" === sZ ? function(ZZ, fZ, QZ, aZ, sZ) {
                JZ.has(QZ.owner) || (JZ.add(QZ.owner), nZ("unfinished", new Error("the character preview hadn't drawn after 10000 ms"), QZ, (() => {
                  var fZ;
                  return {
                    ...null === (fZ = ZZ.drawWaitState) || void 0 === fZ ? void 0 : fZ.call(ZZ),
                    ...(0, hZ.deviceLogFields)()
                  }
                }))), aZ(!1), fZ.then((ZZ => {
                  ZZ && sZ()
                }))
              }(ZZ, GZ, Jf.current, pZ, (() => {
                var fZ;
                DZ.current === ZZ && BZ.current === aZ && ZZ.isReady() && (null === (fZ = wZ.current) || void 0 === fZ || fZ.call(wZ))
              })) : pZ(sZ))
            }))
          }))
        }), [gf]);
      return (0, GZ.useImperativeHandle)(fZ, (() => {
        const ZZ = (ZZ, fZ) => {
          var QZ;
          (YZ.current[ZZ] = fZ, null !== WZ && void 0 !== WZ && WZ[ZZ]) || (null === (QZ = DZ.current) || void 0 === QZ || QZ.setCosmetic(ZZ, fZ), bf())
        };
        return {
          updateCosmetic: ZZ,
          setAllCosmetics(fZ) {
            for (const aZ of yZ.p) {
              var QZ;
              ZZ(aZ, null !== (QZ = fZ[aZ]) && void 0 !== QZ ? QZ : (0, rZ.d)(aZ))
            }
          },
          isReady() {
            var ZZ, fZ;
            return null !== (ZZ = null === (fZ = DZ.current) || void 0 === fZ ? void 0 : fZ.isReady()) && void 0 !== ZZ && ZZ
          },
          resetCamera() {
            var ZZ;
            null === (ZZ = DZ.current) || void 0 === ZZ || ZZ.resetCamera()
          },
          setOrbit(ZZ) {
            var fZ;
            null === (fZ = DZ.current) || void 0 === fZ || fZ.setOrbit(ZZ)
          },
          turnCamera(ZZ) {
            var fZ;
            const QZ = NZ.c[AZ];
            null === (fZ = DZ.current) || void 0 === fZ || fZ.setOrbit({
              ...QZ,
              yaw: QZ.yaw + ZZ
            })
          },
          async ensureReadyForCapture(ZZ) {
            var fZ;
            await (null === (fZ = DZ.current) || void 0 === fZ ? void 0 : fZ.untilDrawn(ZZ))
          },
          getDevTools() {
            var ZZ;
            return null !== (ZZ = DZ.current) && void 0 !== ZZ && ZZ.isReady() ? DZ.current.dev : null
          },
          hideNametag() {
            var ZZ;
            return Gf.current++, null === (ZZ = DZ.current) || void 0 === ZZ || ZZ.setNametag(null), () => {
              var ZZ, fZ;
              (Gf.current--, 0 === Gf.current) && (null === (ZZ = DZ.current) || void 0 === ZZ || ZZ.setNametag(null !== (fZ = ff.current) && void 0 !== fZ ? fZ : null))
            }
          }
        }
      }), [WZ, AZ, bf]), (0, GZ.useEffect)((() => {
        const ZZ = IZ.d.register(bZ);
        let fZ = !0;
        return (() => {
          const ZZ = gZ.j.openCharacter(PZ.current, AZ);
          DZ.current = ZZ, OZ.current = {}, TZ(0), ZZ.ready.then((() => {
            if (fZ && DZ.current === ZZ) {
              if (RZ.current++, TZ(RZ.current), sf.current = af.current, void 0 !== af.current && ZZ.setZoom(af.current), 0 !== Qf.current) {
                const fZ = NZ.c[AZ];
                ZZ.setOrbit({
                  ...fZ,
                  yaw: fZ.yaw + Qf.current
                })
              }
              lZ.current()
            }
          })).catch((QZ => {
            var aZ;
            (console.error("Failed to set up the character preview", QZ), fZ && DZ.current === ZZ) && (gf(!1), nZ("setup", QZ, Jf.current), null === (aZ = jZ.current) || void 0 === aZ || aZ.call(jZ))
          }))
        })(), () => {
          fZ = !1, ZZ();
          DZ.current.close(), DZ.current = null
        }
      }), []), (0, GZ.useEffect)((() => {
        DZ.current.setStill(iZ)
      }), [iZ]), (0, GZ.useEffect)((() => {
        UZ <= 0 || kZ <= 0 || DZ.current.resize(UZ, kZ, VZ)
      }), [UZ, kZ, VZ]), (0, GZ.useEffect)((() => {
        if (!mZ || sf.current === tZ) return;
        sf.current = tZ;
        const ZZ = DZ.current;
        void 0 === tZ ? (ZZ.resetCamera(), ZZ.setOrbit(NZ.c[AZ])) : ZZ.setZoom(tZ)
      }), [tZ, mZ, AZ]), (0, GZ.useEffect)((() => {
        if (0 === FZ) return;
        const ZZ = OZ.current;
        for (const fZ of yZ.p) {
          const QZ = null === WZ || void 0 === WZ ? void 0 : WZ[fZ],
            aZ = ZZ[fZ];
          QZ && QZ !== aZ ? DZ.current.setCosmetic(fZ, QZ) : !QZ && aZ && YZ.current[fZ] && DZ.current.setCosmetic(fZ, YZ.current[fZ])
        }
        OZ.current = {
          ...WZ
        }, pf.current = !0, bf()
      }), [WZ, FZ, bf]), (0, GZ.useEffect)((() => {
        mZ && DZ.current.playEmote(null !== SZ && void 0 !== SZ ? SZ : null)
      }), [SZ, LZ, mZ]), (0, GZ.useEffect)((() => {
        mZ && DZ.current.showScene(HZ)
      }), [HZ, mZ]), (0, GZ.useEffect)((() => {
        mZ && 0 === Gf.current && DZ.current.setNametag(null !== XZ && void 0 !== XZ ? XZ : null)
      }), [XZ, mZ]), (0, GZ.useEffect)((() => {
        if (!vf) return;
        const ZZ = window.setTimeout(qf, 500);
        return () => {
          window.clearTimeout(ZZ)
        }
      }), [vf, qf]), (0, GZ.useEffect)((() => {
        if (!mZ || null === eZ || If) return;
        const ZZ = DZ.current,
          {
            pitch: fZ,
            radius: QZ
          } = NZ.c[AZ];
        if (ZZ.setOrbit({
            yaw: (0, zZ.n)(eZ),
            pitch: fZ,
            radius: QZ
          }), (0, vZ.b)()) return () => {
          DZ.current === ZZ && ZZ.resetCamera()
        };
        const aZ = performance.now();
        let sZ = 0;
        const GZ = pZ => {
          DZ.current === ZZ && (ZZ.setOrbit({
            yaw: eZ + (pZ - aZ) / 6e3 * 2 * Math.PI,
            pitch: fZ,
            radius: QZ
          }), sZ = requestAnimationFrame(GZ))
        };
        return sZ = requestAnimationFrame(GZ), () => {
          cancelAnimationFrame(sZ), DZ.current === ZZ && ZZ.resetCamera()
        }
      }), [mZ, eZ, If]), (0, oZ.jsx)("div", {
        className: sZ()("CharCustomisationPreview", {
          CharCustomisationPreviewLoading: If
        }),
        ref: PZ,
        children: (If || vf) && (0, oZ.jsx)(qZ.h, {
          framing: AZ,
          turntableFromYaw: eZ,
          openingTurn: Qf.current,
          zoom: tZ,
          outfit: nf,
          leaving: !If,
          onGone: qf
        })
      })
    })))
  },
  39482: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      deviceLogFields: () => pZ
    });
    var aZ = QZ(3174),
      sZ = QZ(965);

    function GZ(ZZ) {
      return "number" === typeof ZZ && Number.isFinite(ZZ) && ZZ > 0 ? String(ZZ) : "unknown"
    }

    function pZ() {
      var ZZ;
      return {
        gpu: null !== (ZZ = (0, sZ.y)()) && void 0 !== ZZ ? ZZ : "unknown",
        deviceMemory: GZ((0, aZ.y)()),
        cores: GZ(navigator.hardwareConcurrency)
      }
    }
  },
  39902: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => GZ,
      h: () => NZ
    });
    var aZ = QZ(2017),
      sZ = QZ(4822);

    function GZ(ZZ) {
      var fZ;
      return {
        ...sZ.c.store,
        yaw: sZ.c.store.yaw + (null !== (fZ = aZ.e[ZZ].previewYaw) && void 0 !== fZ ? fZ : 0)
      }
    }

    function pZ(ZZ, fZ) {
      ZZ instanceof Promise ? ZZ.then(fZ).catch((ZZ => {
        console.error("Couldn't open the preview", ZZ)
      })) : fZ(ZZ)
    }
    class yZ {
      constructor(ZZ) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, pZ(ZZ, (ZZ => {
          this.closed ? ZZ.close() : (this.opened = ZZ, null !== this.size && ZZ.resize(this.size.width, this.size.height), null !== this.view && ZZ.show(this.view))
        }))
      }
      show(ZZ) {
        var fZ;
        this.view = ZZ, null === (fZ = this.opened) || void 0 === fZ || fZ.show(ZZ)
      }
      resize(ZZ, fZ) {
        var QZ;
        this.size = {
          width: ZZ,
          height: fZ
        }, null === (QZ = this.opened) || void 0 === QZ || QZ.resize(ZZ, fZ)
      }
      close() {
        var ZZ;
        this.closed = !0, null === (ZZ = this.opened) || void 0 === ZZ || ZZ.close(), this.opened = null
      }
    }
    class rZ {
      constructor(ZZ) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(ZZ).then((ZZ => ZZ.ready)), pZ(ZZ, (ZZ => {
          if (this.closed) ZZ.close();
          else {
            this.opened = ZZ, null !== this.size && ZZ.resize(...this.size);
            for (const [fZ, QZ] of this.cosmetics) ZZ.setCosmetic(fZ, QZ);
            null !== this.armour && ZZ.setArmour(this.armour), this.still && ZZ.setStill(!0), this.sceneShown && ZZ.showScene(!0), this.parked && ZZ.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ZZ, fZ;
        return null !== (ZZ = null === (fZ = this.opened) || void 0 === fZ ? void 0 : fZ.isReady()) && void 0 !== ZZ && ZZ
      }
      setCosmetic(ZZ, fZ) {
        var QZ;
        this.cosmetics.set(ZZ, fZ), null === (QZ = this.opened) || void 0 === QZ || QZ.setCosmetic(ZZ, fZ)
      }
      setNametag(ZZ) {
        var fZ;
        null === (fZ = this.opened) || void 0 === fZ || fZ.setNametag(ZZ)
      }
      playEmote(ZZ) {
        var fZ;
        null === (fZ = this.opened) || void 0 === fZ || fZ.playEmote(ZZ)
      }
      setArmour(ZZ) {
        var fZ;
        this.armour = ZZ, null === (fZ = this.opened) || void 0 === fZ || fZ.setArmour(ZZ)
      }
      showScene(ZZ) {
        var fZ;
        this.sceneShown = ZZ, null === (fZ = this.opened) || void 0 === fZ || fZ.showScene(ZZ)
      }
      setParked(ZZ) {
        var fZ;
        this.parked = ZZ, null === (fZ = this.opened) || void 0 === fZ || fZ.setParked(ZZ)
      }
      setStill(ZZ) {
        var fZ;
        this.still = ZZ, null === (fZ = this.opened) || void 0 === fZ || fZ.setStill(ZZ)
      }
      setOrbit(ZZ) {
        var fZ;
        null === (fZ = this.opened) || void 0 === fZ || fZ.setOrbit(ZZ)
      }
      resetCamera() {
        var ZZ;
        null === (ZZ = this.opened) || void 0 === ZZ || ZZ.resetCamera()
      }
      setZoom(ZZ) {
        var fZ;
        null === (fZ = this.opened) || void 0 === fZ || fZ.setZoom(ZZ)
      }
      async untilDrawn(ZZ) {
        var fZ;
        await this.ready, await (null === (fZ = this.opened) || void 0 === fZ ? void 0 : fZ.untilDrawn(ZZ))
      }
      async untilShown() {
        var ZZ, fZ;
        await this.ready, await (null === (ZZ = this.opened) || void 0 === ZZ || null === (fZ = ZZ.untilShown) || void 0 === fZ ? void 0 : fZ.call(ZZ))
      }
      lastShown() {
        var ZZ, fZ;
        return null !== (ZZ = null === (fZ = this.opened) || void 0 === fZ ? void 0 : fZ.lastShown()) && void 0 !== ZZ ? ZZ : null
      }
      drawWaitState() {
        var ZZ, fZ, QZ;
        return null === this.opened ? {
          opened: "false"
        } : null !== (ZZ = null === (fZ = (QZ = this.opened).drawWaitState) || void 0 === fZ ? void 0 : fZ.call(QZ)) && void 0 !== ZZ ? ZZ : {}
      }
      cantDraw() {
        var ZZ, fZ, QZ;
        return null !== (ZZ = null === (fZ = this.opened) || void 0 === fZ || null === (QZ = fZ.cantDraw) || void 0 === QZ ? void 0 : QZ.call(fZ)) && void 0 !== ZZ && ZZ
      }
      resize() {
        for (var ZZ, fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
        this.size = QZ, null === (ZZ = this.opened) || void 0 === ZZ || ZZ.resize(...QZ)
      }
      close() {
        var ZZ;
        this.closed = !0, null === (ZZ = this.opened) || void 0 === ZZ || ZZ.close(), this.opened = null
      }
    }
    const NZ = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(ZZ) {
        this.host = ZZ
      }
      setDefaultHost(ZZ) {
        this.makeDefault = ZZ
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
      openMob(ZZ) {
        return new yZ(this.current().openMob(ZZ))
      }
      openPet(ZZ) {
        return new yZ(this.current().openPet(ZZ))
      }
      openMobLineup(ZZ) {
        return new yZ(this.current().openMobLineup(ZZ))
      }
      client() {
        return this.current().client
      }
      openCharacter(ZZ, fZ) {
        return new rZ(this.current().openCharacter(ZZ, fZ))
      }
    }
  },
  39895: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => aZ.d,
      g: () => GZ,
      j: () => aZ.h
    });
    var aZ = QZ(39902);
    class sZ {
      constructor() {
        this.client = "wasm"
      }
      open(ZZ) {
        return QZ.e(232).then((() => QZ(13584))).then((ZZ => ZZ.loadWasmPreviews())).then((() => {
          const fZ = aZ.h.hostNow();
          if (fZ === this) throw new Error("the wasm client's previews set no host");
          return ZZ(fZ)
        }))
      }
      openMob(ZZ) {
        return this.open((fZ => fZ.openMob(ZZ)))
      }
      openPet(ZZ) {
        return this.open((fZ => fZ.openPet(ZZ)))
      }
      openMobLineup(ZZ) {
        return this.open((fZ => fZ.openMobLineup(ZZ)))
      }
      openCharacter(ZZ, fZ) {
        return this.open((QZ => QZ.openCharacter(ZZ, fZ)))
      }
    }

    function GZ(ZZ) {
      return aZ.h.openMobLineup(ZZ)
    }
    aZ.h.setDefaultHost((() => new sZ))
  },
  42092: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => aZ,
      h: () => sZ,
      k: () => pZ
    });
    const aZ = 4e5,
      sZ = 16e5,
      GZ = 2;

    function pZ(ZZ, fZ, QZ) {
      let [sZ, pZ] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ZZ, fZ], yZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : aZ, rZ = Math.min(Number.isFinite(QZ) && QZ > 0 ? QZ : 1, GZ);
      const NZ = Math.max(0, sZ, ZZ) * Math.max(0, pZ, fZ) * rZ * rZ;
      return NZ > yZ && (rZ *= Math.sqrt(yZ / NZ)), [Math.max(1, Math.floor(Math.max(0, ZZ) * rZ)), Math.max(1, Math.floor(Math.max(0, fZ) * rZ))]
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);