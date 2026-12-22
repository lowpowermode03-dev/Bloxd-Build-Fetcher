export const id = 290;
export const ids = [290];
export const modules = {
  42179: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => UF
    });
    var EF = yF(70),
      VF = yF(5726);

    function UF(FF, LF, yF) {
      const UF = (0, EF.useRef)(null),
        {
          width: ZF,
          height: pF
        } = (0, VF.b)(FF);
      (0, EF.useEffect)((() => {
        const yF = LF(FF.current);
        return UF.current = yF, () => {
          yF.close(), UF.current = null
        }
      }), [FF, LF]), (0, EF.useEffect)((() => {
        ZF <= 0 || pF <= 0 || UF.current.resize(ZF, pF)
      }), [ZF, pF]), (0, EF.useEffect)((() => {
        UF.current.show(yF)
      }), [yF])
    }
  },
  42160: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => AF,
      i: () => rF,
      l: () => uF
    });
    var EF = yF(42172),
      VF = yF(42168);

    function UF(FF, LF) {
      let [yF, EF, VF] = FF;
      return [0, .5, 1].map((FF => ({
        timeFraction: FF,
        rotation: {
          DU: "catmull-rom-spline",
          point: [yF, EF, VF + (.5 === FF ? LF : 0)]
        }
      })))
    }

    function ZF(FF, LF, yF) {
      return {
        XU: 3200,
        loop: !0,
        PU: {
          Root: {
            timeline: [0, .5, 1].map((FF => ({
              timeFraction: FF,
              position: {
                DU: "catmull-rom-spline",
                point: [0, .5 === FF ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((FF => ({
              timeFraction: FF,
              rotation: {
                DU: "catmull-rom-spline",
                point: [0, .25 === FF ? .12 : .75 === FF ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: UF(FF, yF)
          },
          ArmRightMesh: {
            timeline: UF(LF, -yF)
          }
        }
      }
    }
    const pF = ZF([0, 0, 0], [0, 0, 0], .07),
      uF = (0, VF.c)((0, EF.b)(pF), "mobIdle"),
      HF = ZF([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      NF = ZF([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      rF = (0, VF.c)((0, EF.b)(HF), "gunReady"),
      AF = (0, VF.c)((0, EF.b)(NF), "gunAimed")
  },
  39380: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => UF,
      g: () => HF
    });
    var EF = yF(2063),
      VF = yF(4483);

    function UF(FF) {
      var LF;
      return {
        ...VF.c.store,
        yaw: VF.c.store.yaw + (null !== (LF = EF.b[FF].previewYaw) && void 0 !== LF ? LF : 0)
      }
    }

    function ZF(FF, LF) {
      FF instanceof Promise ? FF.then(LF).catch((FF => {
        console.error("Couldn't open the preview", FF)
      })) : LF(FF)
    }
    class pF {
      constructor(FF) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, ZF(FF, (FF => {
          this.closed ? FF.close() : (this.opened = FF, null !== this.size && FF.resize(this.size.width, this.size.height), null !== this.view && FF.show(this.view))
        }))
      }
      show(FF) {
        var LF;
        this.view = FF, null === (LF = this.opened) || void 0 === LF || LF.show(FF)
      }
      resize(FF, LF) {
        var yF;
        this.size = {
          width: FF,
          height: LF
        }, null === (yF = this.opened) || void 0 === yF || yF.resize(FF, LF)
      }
      close() {
        var FF;
        this.closed = !0, null === (FF = this.opened) || void 0 === FF || FF.close(), this.opened = null
      }
    }
    class uF {
      constructor(FF) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(FF).then((FF => FF.ready)), ZF(FF, (FF => {
          if (this.closed) FF.close();
          else {
            this.opened = FF, null !== this.size && FF.resize(...this.size);
            for (const [LF, yF] of this.cosmetics) FF.setCosmetic(LF, yF);
            null !== this.armour && FF.setArmour(this.armour), this.still && FF.setStill(!0), this.sceneShown && FF.showScene(!0), this.parked && FF.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var FF, LF;
        return null !== (FF = null === (LF = this.opened) || void 0 === LF ? void 0 : LF.isReady()) && void 0 !== FF && FF
      }
      setCosmetic(FF, LF) {
        var yF;
        this.cosmetics.set(FF, LF), null === (yF = this.opened) || void 0 === yF || yF.setCosmetic(FF, LF)
      }
      setNametag(FF) {
        var LF;
        null === (LF = this.opened) || void 0 === LF || LF.setNametag(FF)
      }
      playEmote(FF) {
        var LF;
        null === (LF = this.opened) || void 0 === LF || LF.playEmote(FF)
      }
      setArmour(FF) {
        var LF;
        this.armour = FF, null === (LF = this.opened) || void 0 === LF || LF.setArmour(FF)
      }
      showScene(FF) {
        var LF;
        this.sceneShown = FF, null === (LF = this.opened) || void 0 === LF || LF.showScene(FF)
      }
      setParked(FF) {
        var LF;
        this.parked = FF, null === (LF = this.opened) || void 0 === LF || LF.setParked(FF)
      }
      setStill(FF) {
        var LF;
        this.still = FF, null === (LF = this.opened) || void 0 === LF || LF.setStill(FF)
      }
      setOrbit(FF) {
        var LF;
        null === (LF = this.opened) || void 0 === LF || LF.setOrbit(FF)
      }
      resetCamera() {
        var FF;
        null === (FF = this.opened) || void 0 === FF || FF.resetCamera()
      }
      setZoom(FF) {
        var LF;
        null === (LF = this.opened) || void 0 === LF || LF.setZoom(FF)
      }
      async untilDrawn(FF) {
        var LF;
        await this.ready, await (null === (LF = this.opened) || void 0 === LF ? void 0 : LF.untilDrawn(FF))
      }
      async untilShown() {
        var FF, LF;
        await this.ready, await (null === (FF = this.opened) || void 0 === FF || null === (LF = FF.untilShown) || void 0 === LF ? void 0 : LF.call(FF))
      }
      drawWaitState() {
        var FF, LF, yF;
        return null === this.opened ? {
          opened: "false"
        } : null !== (FF = null === (LF = (yF = this.opened).drawWaitState) || void 0 === LF ? void 0 : LF.call(yF)) && void 0 !== FF ? FF : {}
      }
      cantDraw() {
        var FF, LF, yF;
        return null !== (FF = null === (LF = this.opened) || void 0 === LF || null === (yF = LF.cantDraw) || void 0 === yF ? void 0 : yF.call(LF)) && void 0 !== FF && FF
      }
      resize() {
        for (var FF, LF = arguments.length, yF = new Array(LF), EF = 0; EF < LF; EF++) yF[EF] = arguments[EF];
        this.size = yF, null === (FF = this.opened) || void 0 === FF || FF.resize(...yF)
      }
      close() {
        var FF;
        this.closed = !0, null === (FF = this.opened) || void 0 === FF || FF.close(), this.opened = null
      }
    }
    const HF = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(FF) {
        this.host = FF
      }
      setDefaultHost(FF) {
        this.makeDefault = FF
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
      openMob(FF) {
        return new pF(this.current().openMob(FF))
      }
      openPet(FF) {
        return new pF(this.current().openPet(FF))
      }
      openMobLineup(FF) {
        return new pF(this.current().openMobLineup(FF))
      }
      client() {
        return this.current().client
      }
      openCharacter(FF, LF) {
        return new uF(this.current().openCharacter(FF, LF))
      }
    }
  },
  39377: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => EF.d,
      f: () => UF,
      g: () => EF.g
    });
    var EF = yF(39380);
    class VF {
      constructor() {
        this.client = "wasm"
      }
      open(FF) {
        return yF.e(228).then((() => yF(13093))).then((FF => FF.loadWasmPreviews())).then((() => {
          const LF = EF.g.hostNow();
          if (LF === this) throw new Error("the wasm client's previews set no host");
          return FF(LF)
        }))
      }
      openMob(FF) {
        return this.open((LF => LF.openMob(FF)))
      }
      openPet(FF) {
        return this.open((LF => LF.openPet(FF)))
      }
      openMobLineup(FF) {
        return this.open((LF => LF.openMobLineup(FF)))
      }
      openCharacter(FF, LF) {
        return this.open((yF => yF.openCharacter(FF, LF)))
      }
    }

    function UF(FF) {
      return EF.g.openMobLineup(FF)
    }
    EF.g.setDefaultHost((() => new VF))
  },
  68018: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      FrontlineMvpLineup: () => NF
    });
    var EF = yF(70),
      VF = yF(1302),
      UF = yF.n(VF),
      ZF = yF(39377),
      pF = yF(42160),
      uF = yF(42179),
      HF = yF(1343);
    const NF = (0, EF.memo)((function(FF) {
      let {
        players: LF,
        className: yF
      } = FF;
      const VF = (0, EF.useRef)(null),
        NF = (0, EF.useMemo)((() => LF.map((FF => {
          let {
            cosmetics: LF,
            size: yF,
            heldGun: EF
          } = FF;
          return {
            cosmetics: LF,
            size: yF,
            xI: EF.name,
            animation: EF.aimed ? pF.e : pF.i
          }
        }))), [LF]),
        rF = function(FF) {
          const [LF, yF] = (0, EF.useState)([]);
          return (0, EF.useEffect)((() => {
            yF(FF.map((() => !1)));
            const LF = FF.map(((FF, LF) => {
              let {
                showAfterMs: EF
              } = FF;
              return window.setTimeout((() => {
                yF((FF => FF.map(((FF, yF) => FF || yF === LF))))
              }), EF)
            }));
            return () => {
              for (const FF of LF) window.clearTimeout(FF)
            }
          }), [FF]), LF
        }(LF),
        AF = (0, EF.useMemo)((() => ({
          figures: NF,
          shown: rF
        })), [NF, rF]);
      return (0, uF.b)(VF, ZF.f, AF), (0, HF.jsx)("div", {
        className: UF()("MobPreview", yF),
        ref: VF
      })
    }))
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);