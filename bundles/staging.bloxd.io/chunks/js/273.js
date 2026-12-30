export const id = 273;
export const ids = [272, 273];
export const modules = {
  55198: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      CharacterPreview: () => gK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(59),
      XK = iK(6358),
      VK = iK(722),
      rK = iK(5405),
      QK = iK(3794),
      WK = iK(39887),
      UK = iK(6315),
      vK = iK(96),
      sK = iK(42055),
      jK = iK(3815),
      tK = iK(1625),
      RK = iK(3786),
      cK = iK(3797),
      PK = iK(39456),
      uK = iK(1368);

    function YK(KK, wK, iK, pK) {
      let {
        framing: aK,
        owner: AK
      } = iK;
      try {
        (0, tK.logClientErrorFromEveryPage)(wK, {
          site: "characterPreview",
          step: KK,
          framing: aK,
          owner: AK,
          client: WK.g.client(),
          ...null === pK || void 0 === pK ? void 0 : pK()
        })
      } catch (XK) {
        console.warn("Failed to log the character preview's failure", XK)
      }
    }
    const qK = new Set;
    const gK = (0, AK.memo)((0, AK.forwardRef)((function(KK, wK) {
      let {
        onReady: iK,
        onDrawn: pK,
        onLateDrawn: tK,
        onSetupFailed: gK,
        owner: IK = "other",
        framing: LK = "player",
        forcedCosmetics: HK,
        Tr: hK,
        emotePlaySeq: NK,
        turntableFromYaw: bK = null,
        openingTurn: CK = 0,
        nametag: DK,
        loadingCover: JK = !0,
        loadingOutfit: MK,
        zoom: OK,
        still: dK = !1,
        ip: fK = !1
      } = KK;
      const eK = (0, AK.useRef)(null),
        {
          width: oK,
          height: FK
        } = (0, XK.d)(eK),
        ZK = fK && !(0, vK.isMobile)() && "desktop" === (0, vK.getPlatformType)() ? sK.g : void 0,
        xK = (0, AK.useRef)(null),
        yK = (0, AK.useRef)({}),
        zK = (0, AK.useRef)({}),
        [SK, mK] = (0, AK.useState)(0),
        TK = (0, AK.useRef)(0),
        GK = SK > 0,
        EK = (0, AK.useRef)(iK);
      EK.current = iK;
      const kK = (0, AK.useRef)(pK);
      kK.current = pK;
      const lK = (0, AK.useRef)(tK);
      lK.current = tK;
      const nK = (0, AK.useRef)(gK);
      nK.current = gK;
      const BK = (0, AK.useRef)(null),
        Kw = (0, AK.useRef)(!1),
        ww = (0, AK.useRef)(DK);
      ww.current = DK;
      const iw = (0, AK.useRef)(CK),
        pw = (0, AK.useRef)(OK);
      pw.current = OK;
      const aw = (0, AK.useRef)(OK),
        Aw = (0, AK.useRef)(0),
        Xw = (0, AK.useRef)(!1),
        [Vw, rw] = (0, AK.useState)(!0),
        Qw = (0, AK.useRef)(!0),
        Ww = (0, AK.useCallback)((KK => {
          Qw.current = KK, rw(KK)
        }), []),
        Uw = JK && Vw,
        [vw, sw] = (0, AK.useState)(Uw),
        [jw, tw] = (0, AK.useState)(!1);
      vw !== Uw && (sw(Uw), tw(!Uw && JK));
      const Rw = (0, AK.useCallback)((() => {
          tw(!1)
        }), []),
        [Pw, uw] = (0, AK.useState)(),
        Yw = Object.keys(yK.current).length > 0 ? yK.current : null !== MK && void 0 !== MK ? MK : {},
        qw = null !== Pw && void 0 !== Pw ? Pw : (0, cK.w)(Yw, HK),
        gw = (0, AK.useRef)({
          framing: LK,
          owner: IK
        }),
        Iw = (0, AK.useCallback)((() => {
          const KK = xK.current,
            wK = Boolean(kK.current) && !Kw.current,
            iK = Qw.current;
          if (!KK || !wK && !iK || !Xw.current) return;
          const pK = {};
          BK.current = pK, queueMicrotask((() => {
            if (BK.current !== pK) return;
            iK && xK.current === KK && uw((0, cK.w)(yK.current, zK.current));
            const aK = Promise.all(VK.t.map((wK => KK.untilDrawn(wK)))),
              AK = aK.then((() => function(KK) {
                var wK;
                const iK = null === (wK = KK.untilShown) || void 0 === wK ? void 0 : wK.call(KK);
                return iK ? new Promise((KK => {
                  const wK = setTimeout(KK, 1e4);
                  iK.finally((() => {
                    clearTimeout(wK), KK()
                  }))
                })) : Promise.resolve()
              }(KK))).then((() => {
                var wK;
                return !(null !== (wK = KK.cantDraw) && void 0 !== wK && wK.call(KK))
              }), (wK => (console.error("Failed to draw the character preview", wK), xK.current === KK && BK.current === pK && KK.isReady() && YK("draw", wK, gw.current), !1))),
              XK = new Promise((KK => {
                setTimeout((() => {
                  KK("capped")
                }), 1e4)
              })),
              rK = aK.then((() => "ended"), (() => "ended"));
            Promise.race([rK, XK]).then((KK => "capped" === KK ? KK : AK)).then((aK => {
              if (xK.current !== KK || BK.current !== pK) return;
              iK && Qw.current && Ww(!1);
              const XK = kK.current;
              wK && !Kw.current && XK && (Kw.current = !0, "capped" === aK ? function(KK, wK, iK, pK, aK) {
                qK.has(iK.owner) || (qK.add(iK.owner), YK("unfinished", new Error("the character preview hadn't drawn after 10000 ms"), iK, (() => {
                  var wK;
                  return {
                    ...null === (wK = KK.drawWaitState) || void 0 === wK ? void 0 : wK.call(KK),
                    ...(0, PK.deviceLogFields)()
                  }
                }))), pK(!1), wK.then((KK => {
                  KK && aK()
                }))
              }(KK, AK, gw.current, XK, (() => {
                var wK;
                xK.current === KK && BK.current === pK && KK.isReady() && (null === (wK = lK.current) || void 0 === wK || wK.call(lK))
              })) : XK(aK))
            }))
          }))
        }), [Ww]);
      return (0, AK.useImperativeHandle)(wK, (() => {
        const KK = (KK, wK) => {
          var iK;
          (yK.current[KK] = wK, null !== HK && void 0 !== HK && HK[KK]) || (null === (iK = xK.current) || void 0 === iK || iK.setCosmetic(KK, wK), Iw())
        };
        return {
          updateCosmetic: KK,
          setAllCosmetics(wK) {
            for (const pK of VK.t) {
              var iK;
              KK(pK, null !== (iK = wK[pK]) && void 0 !== iK ? iK : (0, rK.b)(pK))
            }
          },
          isReady() {
            var KK, wK;
            return null !== (KK = null === (wK = xK.current) || void 0 === wK ? void 0 : wK.isReady()) && void 0 !== KK && KK
          },
          resetCamera() {
            var KK;
            null === (KK = xK.current) || void 0 === KK || KK.resetCamera()
          },
          setOrbit(KK) {
            var wK;
            null === (wK = xK.current) || void 0 === wK || wK.setOrbit(KK)
          },
          turnCamera(KK) {
            var wK;
            const iK = QK.d[LK];
            null === (wK = xK.current) || void 0 === wK || wK.setOrbit({
              ...iK,
              yaw: iK.yaw + KK
            })
          },
          async ensureReadyForCapture(KK) {
            var wK;
            await (null === (wK = xK.current) || void 0 === wK ? void 0 : wK.untilDrawn(KK))
          },
          getDevTools() {
            var KK;
            return null !== (KK = xK.current) && void 0 !== KK && KK.isReady() ? xK.current.dev : null
          },
          hideNametag() {
            var KK;
            return Aw.current++, null === (KK = xK.current) || void 0 === KK || KK.setNametag(null), () => {
              var KK, wK;
              (Aw.current--, 0 === Aw.current) && (null === (KK = xK.current) || void 0 === KK || KK.setNametag(null !== (wK = ww.current) && void 0 !== wK ? wK : null))
            }
          }
        }
      }), [HK, LK, Iw]), (0, AK.useEffect)((() => {
        const KK = UK.e.register(IK);
        let wK = !0;
        return (() => {
          const KK = WK.g.openCharacter(eK.current, LK);
          xK.current = KK, zK.current = {}, mK(0), KK.ready.then((() => {
            if (wK && xK.current === KK) {
              if (TK.current++, mK(TK.current), aw.current = pw.current, void 0 !== pw.current && KK.setZoom(pw.current), 0 !== iw.current) {
                const wK = QK.d[LK];
                KK.setOrbit({
                  ...wK,
                  yaw: wK.yaw + iw.current
                })
              }
              EK.current()
            }
          })).catch((iK => {
            var pK;
            (console.error("Failed to set up the character preview", iK), wK && xK.current === KK) && (Ww(!1), YK("setup", iK, gw.current), null === (pK = nK.current) || void 0 === pK || pK.call(nK))
          }))
        })(), () => {
          wK = !1, KK();
          xK.current.close(), xK.current = null
        }
      }), []), (0, AK.useEffect)((() => {
        xK.current.setStill(dK)
      }), [dK]), (0, AK.useEffect)((() => {
        oK <= 0 || FK <= 0 || xK.current.resize(oK, FK, ZK)
      }), [oK, FK, ZK]), (0, AK.useEffect)((() => {
        if (!GK || aw.current === OK) return;
        aw.current = OK;
        const KK = xK.current;
        void 0 === OK ? (KK.resetCamera(), KK.setOrbit(QK.d[LK])) : KK.setZoom(OK)
      }), [OK, GK, LK]), (0, AK.useEffect)((() => {
        if (0 === SK) return;
        const KK = zK.current;
        for (const wK of VK.t) {
          const iK = null === HK || void 0 === HK ? void 0 : HK[wK],
            pK = KK[wK];
          iK && iK !== pK ? xK.current.setCosmetic(wK, iK) : !iK && pK && yK.current[wK] && xK.current.setCosmetic(wK, yK.current[wK])
        }
        zK.current = {
          ...HK
        }, Xw.current = !0, Iw()
      }), [HK, SK, Iw]), (0, AK.useEffect)((() => {
        GK && xK.current.playEmote(null !== hK && void 0 !== hK ? hK : null)
      }), [hK, NK, GK]), (0, AK.useEffect)((() => {
        GK && xK.current.showScene(fK)
      }), [fK, GK]), (0, AK.useEffect)((() => {
        GK && 0 === Aw.current && xK.current.setNametag(null !== DK && void 0 !== DK ? DK : null)
      }), [DK, GK]), (0, AK.useEffect)((() => {
        if (!jw) return;
        const KK = window.setTimeout(Rw, 500);
        return () => {
          window.clearTimeout(KK)
        }
      }), [jw, Rw]), (0, AK.useEffect)((() => {
        if (!GK || null === bK || Uw) return;
        const KK = xK.current,
          {
            pitch: wK,
            radius: iK
          } = QK.d[LK];
        if (KK.setOrbit({
            yaw: (0, cK.q)(bK),
            pitch: wK,
            radius: iK
          }), (0, jK.b)()) return () => {
          xK.current === KK && KK.resetCamera()
        };
        const pK = performance.now();
        let aK = 0;
        const AK = XK => {
          xK.current === KK && (KK.setOrbit({
            yaw: bK + (XK - pK) / 6e3 * 2 * Math.PI,
            pitch: wK,
            radius: iK
          }), aK = requestAnimationFrame(AK))
        };
        return aK = requestAnimationFrame(AK), () => {
          cancelAnimationFrame(aK), xK.current === KK && KK.resetCamera()
        }
      }), [GK, bK, Uw]), (0, uK.jsx)("div", {
        className: aK()("CharCustomisationPreview", {
          CharCustomisationPreviewLoading: Uw
        }),
        ref: eK,
        children: (Uw || jw) && (0, uK.jsx)(RK.g, {
          framing: LK,
          turntableFromYaw: bK,
          openingTurn: iw.current,
          zoom: OK,
          outfit: qw,
          leaving: !Uw,
          onGone: Rw
        })
      })
    })))
  },
  39456: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      deviceLogFields: () => XK
    });
    var pK = iK(3295),
      aK = iK(905);

    function AK(KK) {
      return "number" === typeof KK && Number.isFinite(KK) && KK > 0 ? String(KK) : "unknown"
    }

    function XK() {
      var KK;
      return {
        gpu: null !== (KK = (0, aK.x)()) && void 0 !== KK ? KK : "unknown",
        deviceMemory: AK((0, pK.m)()),
        cores: AK(navigator.hardwareConcurrency)
      }
    }
  },
  39896: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => AK,
      f: () => QK
    });
    var pK = iK(2083),
      aK = iK(3794);

    function AK(KK) {
      var wK;
      return {
        ...aK.d.store,
        yaw: aK.d.store.yaw + (null !== (wK = pK.d[KK].previewYaw) && void 0 !== wK ? wK : 0)
      }
    }

    function XK(KK, wK) {
      KK instanceof Promise ? KK.then(wK).catch((KK => {
        console.error("Couldn't open the preview", KK)
      })) : wK(KK)
    }
    class VK {
      constructor(KK) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, XK(KK, (KK => {
          this.closed ? KK.close() : (this.opened = KK, null !== this.size && KK.resize(this.size.width, this.size.height), null !== this.view && KK.show(this.view))
        }))
      }
      show(KK) {
        var wK;
        this.view = KK, null === (wK = this.opened) || void 0 === wK || wK.show(KK)
      }
      resize(KK, wK) {
        var iK;
        this.size = {
          width: KK,
          height: wK
        }, null === (iK = this.opened) || void 0 === iK || iK.resize(KK, wK)
      }
      close() {
        var KK;
        this.closed = !0, null === (KK = this.opened) || void 0 === KK || KK.close(), this.opened = null
      }
    }
    class rK {
      constructor(KK) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(KK).then((KK => KK.ready)), XK(KK, (KK => {
          if (this.closed) KK.close();
          else {
            this.opened = KK, null !== this.size && KK.resize(...this.size);
            for (const [wK, iK] of this.cosmetics) KK.setCosmetic(wK, iK);
            null !== this.armour && KK.setArmour(this.armour), this.still && KK.setStill(!0), this.sceneShown && KK.showScene(!0), this.parked && KK.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var KK, wK;
        return null !== (KK = null === (wK = this.opened) || void 0 === wK ? void 0 : wK.isReady()) && void 0 !== KK && KK
      }
      setCosmetic(KK, wK) {
        var iK;
        this.cosmetics.set(KK, wK), null === (iK = this.opened) || void 0 === iK || iK.setCosmetic(KK, wK)
      }
      setNametag(KK) {
        var wK;
        null === (wK = this.opened) || void 0 === wK || wK.setNametag(KK)
      }
      playEmote(KK) {
        var wK;
        null === (wK = this.opened) || void 0 === wK || wK.playEmote(KK)
      }
      setArmour(KK) {
        var wK;
        this.armour = KK, null === (wK = this.opened) || void 0 === wK || wK.setArmour(KK)
      }
      showScene(KK) {
        var wK;
        this.sceneShown = KK, null === (wK = this.opened) || void 0 === wK || wK.showScene(KK)
      }
      setParked(KK) {
        var wK;
        this.parked = KK, null === (wK = this.opened) || void 0 === wK || wK.setParked(KK)
      }
      setStill(KK) {
        var wK;
        this.still = KK, null === (wK = this.opened) || void 0 === wK || wK.setStill(KK)
      }
      setOrbit(KK) {
        var wK;
        null === (wK = this.opened) || void 0 === wK || wK.setOrbit(KK)
      }
      resetCamera() {
        var KK;
        null === (KK = this.opened) || void 0 === KK || KK.resetCamera()
      }
      setZoom(KK) {
        var wK;
        null === (wK = this.opened) || void 0 === wK || wK.setZoom(KK)
      }
      async untilDrawn(KK) {
        var wK;
        await this.ready, await (null === (wK = this.opened) || void 0 === wK ? void 0 : wK.untilDrawn(KK))
      }
      async untilShown() {
        var KK, wK;
        await this.ready, await (null === (KK = this.opened) || void 0 === KK || null === (wK = KK.untilShown) || void 0 === wK ? void 0 : wK.call(KK))
      }
      lastShown() {
        var KK, wK;
        return null !== (KK = null === (wK = this.opened) || void 0 === wK ? void 0 : wK.lastShown()) && void 0 !== KK ? KK : null
      }
      drawWaitState() {
        var KK, wK, iK;
        return null === this.opened ? {
          opened: "false"
        } : null !== (KK = null === (wK = (iK = this.opened).drawWaitState) || void 0 === wK ? void 0 : wK.call(iK)) && void 0 !== KK ? KK : {}
      }
      cantDraw() {
        var KK, wK, iK;
        return null !== (KK = null === (wK = this.opened) || void 0 === wK || null === (iK = wK.cantDraw) || void 0 === iK ? void 0 : iK.call(wK)) && void 0 !== KK && KK
      }
      resize() {
        for (var KK, wK = arguments.length, iK = new Array(wK), pK = 0; pK < wK; pK++) iK[pK] = arguments[pK];
        this.size = iK, null === (KK = this.opened) || void 0 === KK || KK.resize(...iK)
      }
      close() {
        var KK;
        this.closed = !0, null === (KK = this.opened) || void 0 === KK || KK.close(), this.opened = null
      }
    }
    const QK = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(KK) {
        this.host = KK
      }
      setDefaultHost(KK) {
        this.makeDefault = KK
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
      openMob(KK) {
        return new VK(this.current().openMob(KK))
      }
      openPet(KK) {
        return new VK(this.current().openPet(KK))
      }
      openMobLineup(KK) {
        return new VK(this.current().openMobLineup(KK))
      }
      client() {
        return this.current().client
      }
      openCharacter(KK, wK) {
        return new rK(this.current().openCharacter(KK, wK))
      }
    }
  },
  39887: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => pK.d,
      d: () => AK,
      g: () => pK.f
    });
    var pK = iK(39896);
    class aK {
      constructor() {
        this.client = "wasm"
      }
      open(KK) {
        return iK.e(234).then((() => iK(13959))).then((KK => KK.loadWasmPreviews())).then((() => {
          const wK = pK.f.hostNow();
          if (wK === this) throw new Error("the wasm client's previews set no host");
          return KK(wK)
        }))
      }
      openMob(KK) {
        return this.open((wK => wK.openMob(KK)))
      }
      openPet(KK) {
        return this.open((wK => wK.openPet(KK)))
      }
      openMobLineup(KK) {
        return this.open((wK => wK.openMobLineup(KK)))
      }
      openCharacter(KK, wK) {
        return this.open((iK => iK.openCharacter(KK, wK)))
      }
    }

    function AK(KK) {
      return pK.f.openMobLineup(KK)
    }
    pK.f.setDefaultHost((() => new aK))
  },
  42055: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => pK,
      g: () => aK,
      j: () => XK
    });
    const pK = 4e5,
      aK = 16e5,
      AK = 2;

    function XK(KK, wK, iK) {
      let [aK, XK] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [KK, wK], VK = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : pK, rK = Math.min(Number.isFinite(iK) && iK > 0 ? iK : 1, AK);
      const QK = Math.max(0, aK, KK) * Math.max(0, XK, wK) * rK * rK;
      return QK > VK && (rK *= Math.sqrt(VK / QK)), [Math.max(1, Math.floor(Math.max(0, KK) * rK)), Math.max(1, Math.floor(Math.max(0, wK) * rK))]
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);