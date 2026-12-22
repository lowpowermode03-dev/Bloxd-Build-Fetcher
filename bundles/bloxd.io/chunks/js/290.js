export const id = 290;
export const ids = [290];
export const modules = {
  42058: (II, LI, eI) => {
    eI.d(LI, {
      e: () => aI
    });
    var AI = eI(73),
      XI = eI(5594);

    function aI(II, LI, eI) {
      const aI = (0, AI.useRef)(null),
        {
          width: KI,
          height: SI
        } = (0, XI.c)(II);
      (0, AI.useEffect)((() => {
        const eI = LI(II.current);
        return aI.current = eI, () => {
          eI.close(), aI.current = null
        }
      }), [II, LI]), (0, AI.useEffect)((() => {
        KI <= 0 || SI <= 0 || aI.current.resize(KI, SI)
      }), [KI, SI]), (0, AI.useEffect)((() => {
        aI.current.show(eI)
      }), [eI])
    }
  },
  42041: (II, LI, eI) => {
    eI.d(LI, {
      c: () => TI,
      g: () => yI,
      j: () => fI
    });
    var AI = eI(42056),
      XI = eI(42047);

    function aI(II, LI) {
      let [eI, AI, XI] = II;
      return [0, .5, 1].map((II => ({
        timeFraction: II,
        rotation: {
          Da: "catmull-rom-spline",
          point: [eI, AI, XI + (.5 === II ? LI : 0)]
        }
      })))
    }

    function KI(II, LI, eI) {
      return {
        sa: 3200,
        loop: !0,
        Fa: {
          Root: {
            timeline: [0, .5, 1].map((II => ({
              timeFraction: II,
              position: {
                Da: "catmull-rom-spline",
                point: [0, .5 === II ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((II => ({
              timeFraction: II,
              rotation: {
                Da: "catmull-rom-spline",
                point: [0, .25 === II ? .12 : .75 === II ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: aI(II, eI)
          },
          ArmRightMesh: {
            timeline: aI(LI, -eI)
          }
        }
      }
    }
    const SI = KI([0, 0, 0], [0, 0, 0], .07),
      fI = (0, XI.d)((0, AI.e)(SI), "mobIdle"),
      GI = KI([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      uI = KI([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      yI = (0, XI.d)((0, AI.e)(GI), "gunReady"),
      TI = (0, XI.d)((0, AI.e)(uI), "gunAimed")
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
  },
  68107: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      FrontlineMvpLineup: () => uI
    });
    var AI = eI(73),
      XI = eI(1309),
      aI = eI.n(XI),
      KI = eI(39272),
      SI = eI(42041),
      fI = eI(42058),
      GI = eI(1336);
    const uI = (0, AI.memo)((function(II) {
      let {
        players: LI,
        className: eI
      } = II;
      const XI = (0, AI.useRef)(null),
        uI = (0, AI.useMemo)((() => LI.map((II => {
          let {
            cosmetics: LI,
            size: eI,
            heldGun: AI
          } = II;
          return {
            cosmetics: LI,
            size: eI,
            vF: AI.name,
            animation: AI.aimed ? SI.c : SI.g
          }
        }))), [LI]),
        yI = function(II) {
          const [LI, eI] = (0, AI.useState)([]);
          return (0, AI.useEffect)((() => {
            eI(II.map((() => !1)));
            const LI = II.map(((II, LI) => {
              let {
                showAfterMs: AI
              } = II;
              return window.setTimeout((() => {
                eI((II => II.map(((II, eI) => II || eI === LI))))
              }), AI)
            }));
            return () => {
              for (const II of LI) window.clearTimeout(II)
            }
          }), [II]), LI
        }(LI),
        TI = (0, AI.useMemo)((() => ({
          figures: uI,
          shown: yI
        })), [uI, yI]);
      return (0, fI.e)(XI, KI.e, TI), (0, GI.jsx)("div", {
        className: aI()("MobPreview", eI),
        ref: XI
      })
    }))
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);