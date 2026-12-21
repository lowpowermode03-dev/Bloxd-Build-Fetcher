export const id = 284;
export const ids = [284];
export const modules = {
  41655: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => pE
    });
    var uE = XE(86),
      OE = XE(5680);

    function pE(EE, mE, XE) {
      const pE = (0, uE.useRef)(null),
        {
          width: lE,
          height: UE
        } = (0, OE.d)(EE);
      (0, uE.useEffect)((() => {
        const XE = mE(EE.current);
        return pE.current = XE, () => {
          XE.close(), pE.current = null
        }
      }), [EE, mE]), (0, uE.useEffect)((() => {
        lE <= 0 || UE <= 0 || pE.current.resize(lE, UE)
      }), [lE, UE]), (0, uE.useEffect)((() => {
        pE.current.show(XE)
      }), [XE])
    }
  },
  41642: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => cE,
      e: () => IE,
      i: () => DE
    });
    var uE = XE(41651),
      OE = XE(41649);

    function pE(EE, mE) {
      let [XE, uE, OE] = EE;
      return [0, .5, 1].map((EE => ({
        timeFraction: EE,
        rotation: {
          Ep: "catmull-rom-spline",
          point: [XE, uE, OE + (.5 === EE ? mE : 0)]
        }
      })))
    }

    function lE(EE, mE, XE) {
      return {
        rO: 3200,
        loop: !0,
        dO: {
          Root: {
            timeline: [0, .5, 1].map((EE => ({
              timeFraction: EE,
              position: {
                Ep: "catmull-rom-spline",
                point: [0, .5 === EE ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((EE => ({
              timeFraction: EE,
              rotation: {
                Ep: "catmull-rom-spline",
                point: [0, .25 === EE ? .12 : .75 === EE ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: pE(EE, XE)
          },
          ArmRightMesh: {
            timeline: pE(mE, -XE)
          }
        }
      }
    }
    const UE = lE([0, 0, 0], [0, 0, 0], .07),
      DE = (0, OE.d)((0, uE.b)(UE), "mobIdle"),
      qE = lE([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      CE = lE([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      IE = (0, OE.d)((0, uE.b)(qE), "gunReady"),
      cE = (0, OE.d)((0, uE.b)(CE), "gunAimed")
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
  },
  67065: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      FrontlineMvpLineup: () => CE
    });
    var uE = XE(86),
      OE = XE(1392),
      pE = XE.n(OE),
      lE = XE(38912),
      UE = XE(41642),
      DE = XE(41655),
      qE = XE(1412);
    const CE = (0, uE.memo)((function(EE) {
      let {
        players: mE,
        className: XE
      } = EE;
      const OE = (0, uE.useRef)(null),
        CE = (0, uE.useMemo)((() => mE.map((EE => {
          let {
            cosmetics: mE,
            size: XE,
            heldGun: uE
          } = EE;
          return {
            cosmetics: mE,
            size: XE,
            bK: uE.name,
            animation: uE.aimed ? UE.b : UE.e
          }
        }))), [mE]),
        IE = function(EE) {
          const [mE, XE] = (0, uE.useState)([]);
          return (0, uE.useEffect)((() => {
            XE(EE.map((() => !1)));
            const mE = EE.map(((EE, mE) => {
              let {
                showAfterMs: uE
              } = EE;
              return window.setTimeout((() => {
                XE((EE => EE.map(((EE, XE) => EE || XE === mE))))
              }), uE)
            }));
            return () => {
              for (const EE of mE) window.clearTimeout(EE)
            }
          }), [EE]), mE
        }(mE),
        cE = (0, uE.useMemo)((() => ({
          figures: CE,
          shown: IE
        })), [CE, IE]);
      return (0, DE.c)(OE, lE.g, cE), (0, qE.jsx)("div", {
        className: pE()("MobPreview", XE),
        ref: OE
      })
    }))
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);