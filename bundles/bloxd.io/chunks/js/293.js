export const id = 293;
export const ids = [293];
export const modules = {
  42713: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => ow
    });
    var sw = xw(66),
      Kw = xw(6307);

    function ow(ww, dw, xw) {
      const ow = (0, sw.useRef)(null),
        {
          width: vw,
          height: Ow
        } = (0, Kw.c)(ww);
      (0, sw.useEffect)((() => {
        const xw = dw(ww.current);
        return ow.current = xw, () => {
          xw.close(), ow.current = null
        }
      }), [ww, dw]), (0, sw.useEffect)((() => {
        vw <= 0 || Ow <= 0 || ow.current.resize(vw, Ow)
      }), [vw, Ow]), (0, sw.useEffect)((() => {
        ow.current.show(xw)
      }), [xw])
    }
  },
  42700: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => bw,
      f: () => Hw,
      j: () => Ww
    });
    var sw = xw(42707),
      Kw = xw(42702);

    function ow(ww, dw) {
      let [xw, sw, Kw] = ww;
      return [0, .5, 1].map((ww => ({
        timeFraction: ww,
        rotation: {
          xK: "catmull-rom-spline",
          point: [xw, sw, Kw + (.5 === ww ? dw : 0)]
        }
      })))
    }

    function vw(ww, dw, xw) {
      return {
        Bs: 3200,
        loop: !0,
        gs: {
          Root: {
            timeline: [0, .5, 1].map((ww => ({
              timeFraction: ww,
              position: {
                xK: "catmull-rom-spline",
                point: [0, .5 === ww ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((ww => ({
              timeFraction: ww,
              rotation: {
                xK: "catmull-rom-spline",
                point: [0, .25 === ww ? .12 : .75 === ww ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: ow(ww, xw)
          },
          ArmRightMesh: {
            timeline: ow(dw, -xw)
          }
        }
      }
    }
    const Ow = vw([0, 0, 0], [0, 0, 0], .07),
      Ww = (0, Kw.c)((0, sw.b)(Ow), "mobIdle"),
      Sw = vw([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      Cw = vw([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      Hw = (0, Kw.c)((0, sw.b)(Sw), "gunReady"),
      bw = (0, Kw.c)((0, sw.b)(Cw), "gunAimed")
  },
  39979: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => ow,
      e: () => Sw
    });
    var sw = xw(2185),
      Kw = xw(3805);

    function ow(ww) {
      var dw;
      return {
        ...Kw.c.store,
        yaw: Kw.c.store.yaw + (null !== (dw = sw.b[ww].previewYaw) && void 0 !== dw ? dw : 0)
      }
    }

    function vw(ww, dw) {
      ww instanceof Promise ? ww.then(dw).catch((ww => {
        console.error("Couldn't open the preview", ww)
      })) : dw(ww)
    }
    class Ow {
      constructor(ww) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, vw(ww, (ww => {
          this.closed ? ww.close() : (this.opened = ww, null !== this.size && ww.resize(this.size.width, this.size.height), null !== this.view && ww.show(this.view))
        }))
      }
      show(ww) {
        var dw;
        this.view = ww, null === (dw = this.opened) || void 0 === dw || dw.show(ww)
      }
      resize(ww, dw) {
        var xw;
        this.size = {
          width: ww,
          height: dw
        }, null === (xw = this.opened) || void 0 === xw || xw.resize(ww, dw)
      }
      close() {
        var ww;
        this.closed = !0, null === (ww = this.opened) || void 0 === ww || ww.close(), this.opened = null
      }
    }
    class Ww {
      constructor(ww) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(ww).then((ww => ww.ready)), vw(ww, (ww => {
          if (this.closed) ww.close();
          else {
            this.opened = ww, null !== this.size && ww.resize(...this.size);
            for (const [dw, xw] of this.cosmetics) ww.setCosmetic(dw, xw);
            null !== this.armour && ww.setArmour(this.armour), this.still && ww.setStill(!0), this.sceneShown && ww.showScene(!0), this.parked && ww.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ww, dw;
        return null !== (ww = null === (dw = this.opened) || void 0 === dw ? void 0 : dw.isReady()) && void 0 !== ww && ww
      }
      setCosmetic(ww, dw) {
        var xw;
        this.cosmetics.set(ww, dw), null === (xw = this.opened) || void 0 === xw || xw.setCosmetic(ww, dw)
      }
      setNametag(ww) {
        var dw;
        null === (dw = this.opened) || void 0 === dw || dw.setNametag(ww)
      }
      playEmote(ww) {
        var dw;
        null === (dw = this.opened) || void 0 === dw || dw.playEmote(ww)
      }
      setArmour(ww) {
        var dw;
        this.armour = ww, null === (dw = this.opened) || void 0 === dw || dw.setArmour(ww)
      }
      showScene(ww) {
        var dw;
        this.sceneShown = ww, null === (dw = this.opened) || void 0 === dw || dw.showScene(ww)
      }
      setParked(ww) {
        var dw;
        this.parked = ww, null === (dw = this.opened) || void 0 === dw || dw.setParked(ww)
      }
      setStill(ww) {
        var dw;
        this.still = ww, null === (dw = this.opened) || void 0 === dw || dw.setStill(ww)
      }
      setOrbit(ww) {
        var dw;
        null === (dw = this.opened) || void 0 === dw || dw.setOrbit(ww)
      }
      resetCamera() {
        var ww;
        null === (ww = this.opened) || void 0 === ww || ww.resetCamera()
      }
      setZoom(ww) {
        var dw;
        null === (dw = this.opened) || void 0 === dw || dw.setZoom(ww)
      }
      async untilDrawn(ww) {
        var dw;
        await this.ready, await (null === (dw = this.opened) || void 0 === dw ? void 0 : dw.untilDrawn(ww))
      }
      async untilShown() {
        var ww, dw;
        await this.ready, await (null === (ww = this.opened) || void 0 === ww || null === (dw = ww.untilShown) || void 0 === dw ? void 0 : dw.call(ww))
      }
      lastShown() {
        var ww, dw;
        return null !== (ww = null === (dw = this.opened) || void 0 === dw ? void 0 : dw.lastShown()) && void 0 !== ww ? ww : null
      }
      drawWaitState() {
        var ww, dw, xw;
        return null === this.opened ? {
          opened: "false"
        } : null !== (ww = null === (dw = (xw = this.opened).drawWaitState) || void 0 === dw ? void 0 : dw.call(xw)) && void 0 !== ww ? ww : {}
      }
      cantDraw() {
        var ww, dw, xw;
        return null !== (ww = null === (dw = this.opened) || void 0 === dw || null === (xw = dw.cantDraw) || void 0 === xw ? void 0 : xw.call(dw)) && void 0 !== ww && ww
      }
      resize() {
        for (var ww, dw = arguments.length, xw = new Array(dw), sw = 0; sw < dw; sw++) xw[sw] = arguments[sw];
        this.size = xw, null === (ww = this.opened) || void 0 === ww || ww.resize(...xw)
      }
      close() {
        var ww;
        this.closed = !0, null === (ww = this.opened) || void 0 === ww || ww.close(), this.opened = null
      }
    }
    const Sw = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(ww) {
        this.host = ww
      }
      setDefaultHost(ww) {
        this.makeDefault = ww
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
      openMob(ww) {
        return new Ow(this.current().openMob(ww))
      }
      openPet(ww) {
        return new Ow(this.current().openPet(ww))
      }
      openMobLineup(ww) {
        return new Ow(this.current().openMobLineup(ww))
      }
      client() {
        return this.current().client
      }
      openCharacter(ww, dw) {
        return new Ww(this.current().openCharacter(ww, dw))
      }
    }
  },
  39971: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => sw.b,
      h: () => ow,
      l: () => sw.e
    });
    var sw = xw(39979);
    class Kw {
      constructor() {
        this.client = "wasm"
      }
      open(ww) {
        return xw.e(234).then((() => xw(13719))).then((ww => ww.loadWasmPreviews())).then((() => {
          const dw = sw.e.hostNow();
          if (dw === this) throw new Error("the wasm client's previews set no host");
          return ww(dw)
        }))
      }
      openMob(ww) {
        return this.open((dw => dw.openMob(ww)))
      }
      openPet(ww) {
        return this.open((dw => dw.openPet(ww)))
      }
      openMobLineup(ww) {
        return this.open((dw => dw.openMobLineup(ww)))
      }
      openCharacter(ww, dw) {
        return this.open((xw => xw.openCharacter(ww, dw)))
      }
    }

    function ow(ww) {
      return sw.e.openMobLineup(ww)
    }
    sw.e.setDefaultHost((() => new Kw))
  },
  68361: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      FrontlineMvpLineup: () => Cw
    });
    var sw = xw(66),
      Kw = xw(1412),
      ow = xw.n(Kw),
      vw = xw(39971),
      Ow = xw(42700),
      Ww = xw(42713),
      Sw = xw(1446);
    const Cw = (0, sw.memo)((function(ww) {
      let {
        players: dw,
        className: xw
      } = ww;
      const Kw = (0, sw.useRef)(null),
        Cw = (0, sw.useMemo)((() => dw.map((ww => {
          let {
            cosmetics: dw,
            size: xw,
            heldGun: sw
          } = ww;
          return {
            cosmetics: dw,
            size: xw,
            HJ: sw.name,
            animation: sw.aimed ? Ow.b : Ow.f
          }
        }))), [dw]),
        Hw = function(ww) {
          const [dw, xw] = (0, sw.useState)([]);
          return (0, sw.useEffect)((() => {
            xw(ww.map((() => !1)));
            const dw = ww.map(((ww, dw) => {
              let {
                showAfterMs: sw
              } = ww;
              return window.setTimeout((() => {
                xw((ww => ww.map(((ww, xw) => ww || xw === dw))))
              }), sw)
            }));
            return () => {
              for (const ww of dw) window.clearTimeout(ww)
            }
          }), [ww]), dw
        }(dw),
        bw = (0, sw.useMemo)((() => ({
          figures: Cw,
          shown: Hw
        })), [Cw, Hw]);
      return (0, Ww.e)(Kw, vw.h, bw), (0, Sw.jsx)("div", {
        className: ow()("MobPreview", xw),
        ref: Kw
      })
    }))
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);