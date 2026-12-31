export const id = 276;
export const ids = [275, 276];
export const modules = {
  55623: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      CharacterPreview: () => lU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(76),
      dU = aU(6508),
      HU = aU(789),
      sU = aU(5509),
      hU = aU(3828),
      DU = aU(40427),
      vU = aU(6456),
      AU = aU(106),
      nU = aU(42557),
      MU = aU(3847),
      KU = aU(1718),
      VU = aU(3820),
      bU = aU(3834),
      CU = aU(39972),
      rU = aU(1455);

    function TU(UU, pU, aU, EU) {
      let {
        framing: cU,
        owner: XU
      } = aU;
      try {
        (0, KU.logClientErrorFromEveryPage)(pU, {
          site: "characterPreview",
          step: UU,
          framing: cU,
          owner: XU,
          client: DU.g.client(),
          ...null === EU || void 0 === EU ? void 0 : EU()
        })
      } catch (dU) {
        console.warn("Failed to log the character preview's failure", dU)
      }
    }

    function fU(UU, pU) {
      var aU, EU;
      const cU = pU ? Promise.resolve(null === (aU = UU.untilNametagSet) || void 0 === aU ? void 0 : aU.call(UU)).then((() => {
        var pU;
        return null === (pU = UU.untilShown) || void 0 === pU ? void 0 : pU.call(UU)
      })) : null === (EU = UU.untilShown) || void 0 === EU ? void 0 : EU.call(UU);
      return cU ? new Promise((UU => {
        const pU = setTimeout(UU, 1e4);
        cU.finally((() => {
          clearTimeout(pU), UU()
        }))
      })) : Promise.resolve()
    }
    const WU = new Set;

    function qU(UU, pU, aU, EU, cU) {
      WU.has(aU.owner) || (WU.add(aU.owner), TU("unfinished", new Error("the character preview hadn't drawn after 10000 ms"), aU, (() => {
        var pU;
        return {
          ...null === (pU = UU.drawWaitState) || void 0 === pU ? void 0 : pU.call(UU),
          ...(0, CU.deviceLogFields)()
        }
      }))), EU(!1), pU.then((UU => {
        UU && cU()
      }))
    }
    const lU = (0, XU.memo)((0, XU.forwardRef)((function(UU, pU) {
      let {
        onReady: aU,
        onDrawn: EU,
        onLateDrawn: KU,
        onSetupFailed: CU,
        owner: WU = "other",
        framing: lU = "player",
        forcedCosmetics: RU,
        rs: FU,
        emotePlaySeq: PU,
        turntableFromYaw: IU = null,
        openingTurn: ZU = 0,
        nametag: xU,
        loadingCover: zU = !0,
        loadingOutfit: BU,
        loadingAwaits: uU,
        zoom: YU,
        still: NU = !1,
        ip: LU = !1
      } = UU;
      const GU = (0, XU.useRef)(null),
        {
          width: SU,
          height: iU
        } = (0, dU.e)(GU),
        jU = LU && !(0, AU.isMobile)() && "desktop" === (0, AU.getPlatformType)() ? nU.e : void 0,
        eU = (0, XU.useRef)(null),
        QU = (0, XU.useRef)({}),
        tU = (0, XU.useRef)({}),
        [JU, yU] = (0, XU.useState)(0),
        kU = (0, XU.useRef)(0),
        oU = JU > 0,
        gU = (0, XU.useRef)(aU);
      gU.current = aU;
      const mU = (0, XU.useRef)(EU);
      mU.current = EU;
      const wU = (0, XU.useRef)(KU);
      wU.current = KU;
      const OU = (0, XU.useRef)(CU);
      OU.current = CU;
      const Up = (0, XU.useRef)(null),
        pp = (0, XU.useRef)(!1),
        ap = (0, XU.useRef)(xU);
      ap.current = xU;
      const Ep = (0, XU.useRef)(ZU),
        cp = (0, XU.useRef)(YU);
      cp.current = YU;
      const Xp = (0, XU.useRef)(YU),
        dp = (0, XU.useRef)(0),
        Hp = (0, XU.useRef)(uU);
      Hp.current = uU;
      const sp = (0, XU.useRef)(!1),
        [hp, Dp] = (0, XU.useState)(!0),
        vp = (0, XU.useRef)(!0),
        Ap = (0, XU.useCallback)((UU => {
          vp.current = UU, Dp(UU)
        }), []),
        np = zU && hp,
        [Mp, Kp] = (0, XU.useState)(np),
        [Vp, bp] = (0, XU.useState)(!1);
      Mp !== np && (Kp(np), bp(!np && zU));
      const Cp = (0, XU.useCallback)((() => {
          bp(!1)
        }), []),
        [rp, Tp] = (0, XU.useState)(),
        fp = Object.keys(QU.current).length > 0 ? QU.current : null !== BU && void 0 !== BU ? BU : {},
        Wp = null !== rp && void 0 !== rp ? rp : (0, bU.u)(fp, RU),
        qp = (0, XU.useRef)({
          framing: lU,
          owner: WU
        }),
        lp = (0, XU.useCallback)((() => {
          const UU = eU.current,
            pU = Boolean(mU.current) && !pp.current,
            aU = vp.current;
          if (!UU || !pU && !aU || !sp.current || "outfit" === Hp.current) return;
          const EU = {};
          Up.current = EU, queueMicrotask((() => {
            if (Up.current !== EU) return;
            aU && eU.current === UU && Tp((0, bU.u)(QU.current, tU.current));
            const cU = Promise.all(HU.o.map((pU => UU.untilDrawn(pU)))),
              XU = cU.then((() => fU(UU, "nametag" === Hp.current))).then((() => {
                var pU;
                return !(null !== (pU = UU.cantDraw) && void 0 !== pU && pU.call(UU))
              }), (pU => (console.error("Failed to draw the character preview", pU), eU.current === UU && Up.current === EU && UU.isReady() && TU("draw", pU, qp.current), !1))),
              dU = new Promise((UU => {
                setTimeout((() => {
                  UU("capped")
                }), 1e4)
              })),
              sU = cU.then((() => "ended"), (() => "ended"));
            Promise.race([sU, dU]).then((UU => "capped" === UU ? UU : XU)).then((cU => {
              if (eU.current !== UU || Up.current !== EU) return;
              aU && vp.current && Ap(!1);
              const dU = mU.current;
              pU && !pp.current && dU && (pp.current = !0, "capped" === cU ? qU(UU, XU, qp.current, dU, (() => {
                var pU;
                eU.current === UU && Up.current === EU && UU.isReady() && (null === (pU = wU.current) || void 0 === pU || pU.call(wU))
              })) : dU(cU))
            }))
          }))
        }), [Ap]);
      return (0, XU.useImperativeHandle)(pU, (() => {
        const UU = (UU, pU) => {
          var aU;
          (QU.current[UU] = pU, null !== RU && void 0 !== RU && RU[UU]) || (null === (aU = eU.current) || void 0 === aU || aU.setCosmetic(UU, pU), lp())
        };
        return {
          updateCosmetic: UU,
          setAllCosmetics(pU) {
            for (const EU of HU.o) {
              var aU;
              UU(EU, null !== (aU = pU[EU]) && void 0 !== aU ? aU : (0, sU.b)(EU))
            }
          },
          isReady() {
            var UU, pU;
            return null !== (UU = null === (pU = eU.current) || void 0 === pU ? void 0 : pU.isReady()) && void 0 !== UU && UU
          },
          resetCamera() {
            var UU;
            null === (UU = eU.current) || void 0 === UU || UU.resetCamera()
          },
          setOrbit(UU) {
            var pU;
            null === (pU = eU.current) || void 0 === pU || pU.setOrbit(UU)
          },
          turnCamera(UU) {
            var pU;
            const aU = hU.b[lU];
            null === (pU = eU.current) || void 0 === pU || pU.setOrbit({
              ...aU,
              yaw: aU.yaw + UU
            })
          },
          async ensureReadyForCapture(UU) {
            var pU;
            await (null === (pU = eU.current) || void 0 === pU ? void 0 : pU.untilDrawn(UU))
          },
          getDevTools() {
            var UU;
            return null !== (UU = eU.current) && void 0 !== UU && UU.isReady() ? eU.current.dev : null
          },
          hideNametag() {
            var UU;
            return dp.current++, null === (UU = eU.current) || void 0 === UU || UU.setNametag(null), () => {
              var UU, pU;
              (dp.current--, 0 === dp.current) && (null === (UU = eU.current) || void 0 === UU || UU.setNametag(null !== (pU = ap.current) && void 0 !== pU ? pU : null))
            }
          }
        }
      }), [RU, lU, lp]), (0, XU.useEffect)((() => {
        const UU = vU.d.register(WU);
        let pU = !0;
        return (() => {
          const UU = DU.g.openCharacter(GU.current, lU);
          eU.current = UU, tU.current = {}, yU(0), UU.ready.then((() => {
            if (pU && eU.current === UU) {
              if (kU.current++, yU(kU.current), Xp.current = cp.current, void 0 !== cp.current && UU.setZoom(cp.current), 0 !== Ep.current) {
                const pU = hU.b[lU];
                UU.setOrbit({
                  ...pU,
                  yaw: pU.yaw + Ep.current
                })
              }
              gU.current()
            }
          })).catch((aU => {
            var EU;
            (console.error("Failed to set up the character preview", aU), pU && eU.current === UU) && (Ap(!1), TU("setup", aU, qp.current), null === (EU = OU.current) || void 0 === EU || EU.call(OU))
          }))
        })(), () => {
          pU = !1, UU();
          eU.current.close(), eU.current = null
        }
      }), []), (0, XU.useEffect)((() => {
        eU.current.setStill(NU)
      }), [NU]), (0, XU.useEffect)((() => {
        SU <= 0 || iU <= 0 || eU.current.resize(SU, iU, jU)
      }), [SU, iU, jU]), (0, XU.useEffect)((() => {
        if (!oU || Xp.current === YU) return;
        Xp.current = YU;
        const UU = eU.current;
        void 0 === YU ? (UU.resetCamera(), UU.setOrbit(hU.b[lU])) : UU.setZoom(YU)
      }), [YU, oU, lU]), (0, XU.useEffect)((() => {
        if (0 === JU) return;
        const UU = tU.current;
        for (const pU of HU.o) {
          const aU = null === RU || void 0 === RU ? void 0 : RU[pU],
            EU = UU[pU];
          aU && aU !== EU ? eU.current.setCosmetic(pU, aU) : !aU && EU && QU.current[pU] && eU.current.setCosmetic(pU, QU.current[pU])
        }
        tU.current = {
          ...RU
        }, sp.current = !0, lp()
      }), [RU, JU, lp]), (0, XU.useEffect)((() => {
        oU && eU.current.playEmote(null !== FU && void 0 !== FU ? FU : null)
      }), [FU, PU, oU]), (0, XU.useEffect)((() => {
        oU && eU.current.showScene(LU)
      }), [LU, oU]), (0, XU.useEffect)((() => {
        oU && 0 === dp.current && eU.current.setNametag(null !== xU && void 0 !== xU ? xU : null)
      }), [xU, oU]), (0, XU.useEffect)((() => {
        if (!Vp) return;
        const UU = window.setTimeout(Cp, 500);
        return () => {
          window.clearTimeout(UU)
        }
      }), [Vp, Cp]), (0, XU.useEffect)((() => {
        if (!oU || null === IU || np) return;
        const UU = eU.current,
          {
            pitch: pU,
            radius: aU
          } = hU.b[lU];
        if (UU.setOrbit({
            yaw: (0, bU.q)(IU),
            pitch: pU,
            radius: aU
          }), (0, MU.b)()) return () => {
          eU.current === UU && UU.resetCamera()
        };
        const EU = performance.now();
        let cU = 0;
        const XU = dU => {
          eU.current === UU && (UU.setOrbit({
            yaw: IU + (dU - EU) / 6e3 * 2 * Math.PI,
            pitch: pU,
            radius: aU
          }), cU = requestAnimationFrame(XU))
        };
        return cU = requestAnimationFrame(XU), () => {
          cancelAnimationFrame(cU), eU.current === UU && UU.resetCamera()
        }
      }), [oU, IU, np]), (0, rU.jsx)("div", {
        className: cU()("CharCustomisationPreview", {
          CharCustomisationPreviewLoading: np
        }),
        ref: GU,
        children: (np || Vp) && (0, rU.jsx)(VU.h, {
          framing: lU,
          ip: LU,
          turntableFromYaw: IU,
          openingTurn: Ep.current,
          zoom: YU,
          outfit: Wp,
          leaving: !np,
          onGone: Cp
        })
      })
    })))
  },
  39972: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      deviceLogFields: () => dU
    });
    var EU = aU(3344),
      cU = aU(996);

    function XU(UU) {
      return "number" === typeof UU && Number.isFinite(UU) && UU > 0 ? String(UU) : "unknown"
    }

    function dU() {
      var UU;
      return {
        gpu: null !== (UU = (0, cU.A)()) && void 0 !== UU ? UU : "unknown",
        deviceMemory: XU((0, EU.w)()),
        cores: XU(navigator.hardwareConcurrency)
      }
    }
  },
  40435: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => XU,
      h: () => hU
    });
    var EU = aU(2125),
      cU = aU(3828);

    function XU(UU) {
      var pU;
      return {
        ...cU.b.store,
        yaw: cU.b.store.yaw + (null !== (pU = EU.c[UU].previewYaw) && void 0 !== pU ? pU : 0)
      }
    }

    function dU(UU, pU) {
      UU instanceof Promise ? UU.then(pU).catch((UU => {
        console.error("Couldn't open the preview", UU)
      })) : pU(UU)
    }
    class HU {
      constructor(UU) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, dU(UU, (UU => {
          this.closed ? UU.close() : (this.opened = UU, null !== this.size && UU.resize(this.size.width, this.size.height), null !== this.view && UU.show(this.view))
        }))
      }
      show(UU) {
        var pU;
        this.view = UU, null === (pU = this.opened) || void 0 === pU || pU.show(UU)
      }
      resize(UU, pU) {
        var aU;
        this.size = {
          width: UU,
          height: pU
        }, null === (aU = this.opened) || void 0 === aU || aU.resize(UU, pU)
      }
      close() {
        var UU;
        this.closed = !0, null === (UU = this.opened) || void 0 === UU || UU.close(), this.opened = null
      }
    }
    class sU {
      constructor(UU) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(UU).then((UU => UU.ready)), dU(UU, (UU => {
          if (this.closed) UU.close();
          else {
            this.opened = UU, null !== this.size && UU.resize(...this.size);
            for (const [pU, aU] of this.cosmetics) UU.setCosmetic(pU, aU);
            null !== this.armour && UU.setArmour(this.armour), this.still && UU.setStill(!0), this.sceneShown && UU.showScene(!0), this.parked && UU.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var UU, pU;
        return null !== (UU = null === (pU = this.opened) || void 0 === pU ? void 0 : pU.isReady()) && void 0 !== UU && UU
      }
      setCosmetic(UU, pU) {
        var aU;
        this.cosmetics.set(UU, pU), null === (aU = this.opened) || void 0 === aU || aU.setCosmetic(UU, pU)
      }
      setNametag(UU) {
        var pU;
        null === (pU = this.opened) || void 0 === pU || pU.setNametag(UU)
      }
      async untilNametagSet() {
        var UU, pU;
        await this.ready, await (null === (UU = this.opened) || void 0 === UU || null === (pU = UU.untilNametagSet) || void 0 === pU ? void 0 : pU.call(UU))
      }
      playEmote(UU) {
        var pU;
        null === (pU = this.opened) || void 0 === pU || pU.playEmote(UU)
      }
      setArmour(UU) {
        var pU;
        this.armour = UU, null === (pU = this.opened) || void 0 === pU || pU.setArmour(UU)
      }
      showScene(UU) {
        var pU;
        this.sceneShown = UU, null === (pU = this.opened) || void 0 === pU || pU.showScene(UU)
      }
      setParked(UU) {
        var pU;
        this.parked = UU, null === (pU = this.opened) || void 0 === pU || pU.setParked(UU)
      }
      setStill(UU) {
        var pU;
        this.still = UU, null === (pU = this.opened) || void 0 === pU || pU.setStill(UU)
      }
      setOrbit(UU) {
        var pU;
        null === (pU = this.opened) || void 0 === pU || pU.setOrbit(UU)
      }
      resetCamera() {
        var UU;
        null === (UU = this.opened) || void 0 === UU || UU.resetCamera()
      }
      setZoom(UU) {
        var pU;
        null === (pU = this.opened) || void 0 === pU || pU.setZoom(UU)
      }
      async untilDrawn(UU) {
        var pU;
        await this.ready, await (null === (pU = this.opened) || void 0 === pU ? void 0 : pU.untilDrawn(UU))
      }
      async untilShown() {
        var UU, pU;
        await this.ready, await (null === (UU = this.opened) || void 0 === UU || null === (pU = UU.untilShown) || void 0 === pU ? void 0 : pU.call(UU))
      }
      lastShown() {
        var UU, pU;
        return null !== (UU = null === (pU = this.opened) || void 0 === pU ? void 0 : pU.lastShown()) && void 0 !== UU ? UU : null
      }
      drawWaitState() {
        var UU, pU, aU;
        return null === this.opened ? {
          opened: "false"
        } : null !== (UU = null === (pU = (aU = this.opened).drawWaitState) || void 0 === pU ? void 0 : pU.call(aU)) && void 0 !== UU ? UU : {}
      }
      cantDraw() {
        var UU, pU, aU;
        return null !== (UU = null === (pU = this.opened) || void 0 === pU || null === (aU = pU.cantDraw) || void 0 === aU ? void 0 : aU.call(pU)) && void 0 !== UU && UU
      }
      resize() {
        for (var UU, pU = arguments.length, aU = new Array(pU), EU = 0; EU < pU; EU++) aU[EU] = arguments[EU];
        this.size = aU, null === (UU = this.opened) || void 0 === UU || UU.resize(...aU)
      }
      close() {
        var UU;
        this.closed = !0, null === (UU = this.opened) || void 0 === UU || UU.close(), this.opened = null
      }
    }
    const hU = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(UU) {
        this.host = UU
      }
      setDefaultHost(UU) {
        this.makeDefault = UU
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
      openMob(UU) {
        return new HU(this.current().openMob(UU))
      }
      openPet(UU) {
        return new HU(this.current().openPet(UU))
      }
      openMobLineup(UU) {
        return new HU(this.current().openMobLineup(UU))
      }
      client() {
        return this.current().client
      }
      openCharacter(UU, pU) {
        return new sU(this.current().openCharacter(UU, pU))
      }
    }
  },
  40427: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => EU.e,
      f: () => XU,
      g: () => EU.h
    });
    var EU = aU(40435);
    class cU {
      constructor() {
        this.client = "wasm"
      }
      open(UU) {
        return aU.e(236).then((() => aU(14034))).then((UU => UU.loadWasmPreviews())).then((() => {
          const pU = EU.h.hostNow();
          if (pU === this) throw new Error("the wasm client's previews set no host");
          return UU(pU)
        }))
      }
      openMob(UU) {
        return this.open((pU => pU.openMob(UU)))
      }
      openPet(UU) {
        return this.open((pU => pU.openPet(UU)))
      }
      openMobLineup(UU) {
        return this.open((pU => pU.openMobLineup(UU)))
      }
      openCharacter(UU, pU) {
        return this.open((aU => aU.openCharacter(UU, pU)))
      }
    }

    function XU(UU) {
      return EU.h.openMobLineup(UU)
    }
    EU.h.setDefaultHost((() => new cU))
  },
  42557: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => EU,
      e: () => cU,
      g: () => dU
    });
    const EU = 4e5,
      cU = 16e5,
      XU = 2;

    function dU(UU, pU, aU) {
      let [cU, dU] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [UU, pU], HU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : EU, sU = Math.min(Number.isFinite(aU) && aU > 0 ? aU : 1, XU);
      const hU = Math.max(0, cU, UU) * Math.max(0, dU, pU) * sU * sU;
      return hU > HU && (sU *= Math.sqrt(HU / hU)), [Math.max(1, Math.floor(Math.max(0, UU) * sU)), Math.max(1, Math.floor(Math.max(0, pU) * sU))]
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);