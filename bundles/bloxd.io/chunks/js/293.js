export const id = 293;
export const ids = [293];
export const modules = {
  42630: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => AK
    });
    var pK = iK(59),
      aK = iK(6358);

    function AK(KK, wK, iK) {
      const AK = (0, pK.useRef)(null),
        {
          width: XK,
          height: VK
        } = (0, aK.d)(KK);
      (0, pK.useEffect)((() => {
        const iK = wK(KK.current);
        return AK.current = iK, () => {
          iK.close(), AK.current = null
        }
      }), [KK, wK]), (0, pK.useEffect)((() => {
        XK <= 0 || VK <= 0 || AK.current.resize(XK, VK)
      }), [XK, VK]), (0, pK.useEffect)((() => {
        AK.current.show(iK)
      }), [iK])
    }
  },
  42616: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => vK,
      f: () => UK,
      g: () => rK
    });
    var pK = iK(42627),
      aK = iK(42625);

    function AK(KK, wK) {
      let [iK, pK, aK] = KK;
      return [0, .5, 1].map((KK => ({
        timeFraction: KK,
        rotation: {
          ep: "catmull-rom-spline",
          point: [iK, pK, aK + (.5 === KK ? wK : 0)]
        }
      })))
    }

    function XK(KK, wK, iK) {
      return {
        Jp: 3200,
        loop: !0,
        Op: {
          Root: {
            timeline: [0, .5, 1].map((KK => ({
              timeFraction: KK,
              position: {
                ep: "catmull-rom-spline",
                point: [0, .5 === KK ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((KK => ({
              timeFraction: KK,
              rotation: {
                ep: "catmull-rom-spline",
                point: [0, .25 === KK ? .12 : .75 === KK ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: AK(KK, iK)
          },
          ArmRightMesh: {
            timeline: AK(wK, -iK)
          }
        }
      }
    }
    const VK = XK([0, 0, 0], [0, 0, 0], .07),
      rK = (0, aK.d)((0, pK.b)(VK), "mobIdle"),
      QK = XK([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      WK = XK([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      UK = (0, aK.d)((0, pK.b)(QK), "gunReady"),
      vK = (0, aK.d)((0, pK.b)(WK), "gunAimed")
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
  68705: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      FrontlineMvpLineup: () => WK
    });
    var pK = iK(59),
      aK = iK(1340),
      AK = iK.n(aK),
      XK = iK(39887),
      VK = iK(42616),
      rK = iK(42630),
      QK = iK(1368);
    const WK = (0, pK.memo)((function(KK) {
      let {
        players: wK,
        className: iK
      } = KK;
      const aK = (0, pK.useRef)(null),
        WK = (0, pK.useMemo)((() => wK.map((KK => {
          let {
            cosmetics: wK,
            size: iK,
            heldGun: pK
          } = KK;
          return {
            cosmetics: wK,
            size: iK,
            zC: pK.name,
            animation: pK.aimed ? VK.e : VK.f
          }
        }))), [wK]),
        UK = function(KK) {
          const [wK, iK] = (0, pK.useState)([]);
          return (0, pK.useEffect)((() => {
            iK(KK.map((() => !1)));
            const wK = KK.map(((KK, wK) => {
              let {
                showAfterMs: pK
              } = KK;
              return window.setTimeout((() => {
                iK((KK => KK.map(((KK, iK) => KK || iK === wK))))
              }), pK)
            }));
            return () => {
              for (const KK of wK) window.clearTimeout(KK)
            }
          }), [KK]), wK
        }(wK),
        vK = (0, pK.useMemo)((() => ({
          figures: WK,
          shown: UK
        })), [WK, UK]);
      return (0, rK.e)(aK, XK.d, vK), (0, QK.jsx)("div", {
        className: AK()("MobPreview", iK),
        ref: aK
      })
    }))
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);