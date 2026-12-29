export const id = 293;
export const ids = [293];
export const modules = {
  42665: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => kh
    });
    var xh = Bh(52),
      Vh = Bh(6195);

    function kh(hh, bh, Bh) {
      const kh = (0, xh.useRef)(null),
        {
          width: Oh,
          height: vh
        } = (0, Vh.d)(hh);
      (0, xh.useEffect)((() => {
        const Bh = bh(hh.current);
        return kh.current = Bh, () => {
          Bh.close(), kh.current = null
        }
      }), [hh, bh]), (0, xh.useEffect)((() => {
        Oh <= 0 || vh <= 0 || kh.current.resize(Oh, vh)
      }), [Oh, vh]), (0, xh.useEffect)((() => {
        kh.current.show(Bh)
      }), [Bh])
    }
  },
  42646: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Wh,
      f: () => oh,
      g: () => Zh
    });
    var xh = Bh(42657),
      Vh = Bh(42648);

    function kh(hh, bh) {
      let [Bh, xh, Vh] = hh;
      return [0, .5, 1].map((hh => ({
        timeFraction: hh,
        rotation: {
          yx: "catmull-rom-spline",
          point: [Bh, xh, Vh + (.5 === hh ? bh : 0)]
        }
      })))
    }

    function Oh(hh, bh, Bh) {
      return {
        qx: 3200,
        loop: !0,
        Dx: {
          Root: {
            timeline: [0, .5, 1].map((hh => ({
              timeFraction: hh,
              position: {
                yx: "catmull-rom-spline",
                point: [0, .5 === hh ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((hh => ({
              timeFraction: hh,
              rotation: {
                yx: "catmull-rom-spline",
                point: [0, .25 === hh ? .12 : .75 === hh ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: kh(hh, Bh)
          },
          ArmRightMesh: {
            timeline: kh(bh, -Bh)
          }
        }
      }
    }
    const vh = Oh([0, 0, 0], [0, 0, 0], .07),
      Zh = (0, Vh.c)((0, xh.c)(vh), "mobIdle"),
      Rh = Oh([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      nh = Oh([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      oh = (0, Vh.c)((0, xh.c)(Rh), "gunReady"),
      Wh = (0, Vh.c)((0, xh.c)(nh), "gunAimed")
  },
  39872: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => kh,
      g: () => Rh
    });
    var xh = Bh(2022),
      Vh = Bh(3675);

    function kh(hh) {
      var bh;
      return {
        ...Vh.e.store,
        yaw: Vh.e.store.yaw + (null !== (bh = xh.d[hh].previewYaw) && void 0 !== bh ? bh : 0)
      }
    }

    function Oh(hh, bh) {
      hh instanceof Promise ? hh.then(bh).catch((hh => {
        console.error("Couldn't open the preview", hh)
      })) : bh(hh)
    }
    class vh {
      constructor(hh) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Oh(hh, (hh => {
          this.closed ? hh.close() : (this.opened = hh, null !== this.size && hh.resize(this.size.width, this.size.height), null !== this.view && hh.show(this.view))
        }))
      }
      show(hh) {
        var bh;
        this.view = hh, null === (bh = this.opened) || void 0 === bh || bh.show(hh)
      }
      resize(hh, bh) {
        var Bh;
        this.size = {
          width: hh,
          height: bh
        }, null === (Bh = this.opened) || void 0 === Bh || Bh.resize(hh, bh)
      }
      close() {
        var hh;
        this.closed = !0, null === (hh = this.opened) || void 0 === hh || hh.close(), this.opened = null
      }
    }
    class Zh {
      constructor(hh) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(hh).then((hh => hh.ready)), Oh(hh, (hh => {
          if (this.closed) hh.close();
          else {
            this.opened = hh, null !== this.size && hh.resize(...this.size);
            for (const [bh, Bh] of this.cosmetics) hh.setCosmetic(bh, Bh);
            null !== this.armour && hh.setArmour(this.armour), this.still && hh.setStill(!0), this.sceneShown && hh.showScene(!0), this.parked && hh.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var hh, bh;
        return null !== (hh = null === (bh = this.opened) || void 0 === bh ? void 0 : bh.isReady()) && void 0 !== hh && hh
      }
      setCosmetic(hh, bh) {
        var Bh;
        this.cosmetics.set(hh, bh), null === (Bh = this.opened) || void 0 === Bh || Bh.setCosmetic(hh, bh)
      }
      setNametag(hh) {
        var bh;
        null === (bh = this.opened) || void 0 === bh || bh.setNametag(hh)
      }
      playEmote(hh) {
        var bh;
        null === (bh = this.opened) || void 0 === bh || bh.playEmote(hh)
      }
      setArmour(hh) {
        var bh;
        this.armour = hh, null === (bh = this.opened) || void 0 === bh || bh.setArmour(hh)
      }
      showScene(hh) {
        var bh;
        this.sceneShown = hh, null === (bh = this.opened) || void 0 === bh || bh.showScene(hh)
      }
      setParked(hh) {
        var bh;
        this.parked = hh, null === (bh = this.opened) || void 0 === bh || bh.setParked(hh)
      }
      setStill(hh) {
        var bh;
        this.still = hh, null === (bh = this.opened) || void 0 === bh || bh.setStill(hh)
      }
      setOrbit(hh) {
        var bh;
        null === (bh = this.opened) || void 0 === bh || bh.setOrbit(hh)
      }
      resetCamera() {
        var hh;
        null === (hh = this.opened) || void 0 === hh || hh.resetCamera()
      }
      setZoom(hh) {
        var bh;
        null === (bh = this.opened) || void 0 === bh || bh.setZoom(hh)
      }
      async untilDrawn(hh) {
        var bh;
        await this.ready, await (null === (bh = this.opened) || void 0 === bh ? void 0 : bh.untilDrawn(hh))
      }
      async untilShown() {
        var hh, bh;
        await this.ready, await (null === (hh = this.opened) || void 0 === hh || null === (bh = hh.untilShown) || void 0 === bh ? void 0 : bh.call(hh))
      }
      lastShown() {
        var hh, bh;
        return null !== (hh = null === (bh = this.opened) || void 0 === bh ? void 0 : bh.lastShown()) && void 0 !== hh ? hh : null
      }
      drawWaitState() {
        var hh, bh, Bh;
        return null === this.opened ? {
          opened: "false"
        } : null !== (hh = null === (bh = (Bh = this.opened).drawWaitState) || void 0 === bh ? void 0 : bh.call(Bh)) && void 0 !== hh ? hh : {}
      }
      cantDraw() {
        var hh, bh, Bh;
        return null !== (hh = null === (bh = this.opened) || void 0 === bh || null === (Bh = bh.cantDraw) || void 0 === Bh ? void 0 : Bh.call(bh)) && void 0 !== hh && hh
      }
      resize() {
        for (var hh, bh = arguments.length, Bh = new Array(bh), xh = 0; xh < bh; xh++) Bh[xh] = arguments[xh];
        this.size = Bh, null === (hh = this.opened) || void 0 === hh || hh.resize(...Bh)
      }
      close() {
        var hh;
        this.closed = !0, null === (hh = this.opened) || void 0 === hh || hh.close(), this.opened = null
      }
    }
    const Rh = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(hh) {
        this.host = hh
      }
      setDefaultHost(hh) {
        this.makeDefault = hh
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
      openMob(hh) {
        return new vh(this.current().openMob(hh))
      }
      openPet(hh) {
        return new vh(this.current().openPet(hh))
      }
      openMobLineup(hh) {
        return new vh(this.current().openMobLineup(hh))
      }
      client() {
        return this.current().client
      }
      openCharacter(hh, bh) {
        return new Zh(this.current().openCharacter(hh, bh))
      }
    }
  },
  39863: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => xh.c,
      f: () => kh,
      i: () => xh.g
    });
    var xh = Bh(39872);
    class Vh {
      constructor() {
        this.client = "wasm"
      }
      open(hh) {
        return Bh.e(234).then((() => Bh(13710))).then((hh => hh.loadWasmPreviews())).then((() => {
          const bh = xh.g.hostNow();
          if (bh === this) throw new Error("the wasm client's previews set no host");
          return hh(bh)
        }))
      }
      openMob(hh) {
        return this.open((bh => bh.openMob(hh)))
      }
      openPet(hh) {
        return this.open((bh => bh.openPet(hh)))
      }
      openMobLineup(hh) {
        return this.open((bh => bh.openMobLineup(hh)))
      }
      openCharacter(hh, bh) {
        return this.open((Bh => Bh.openCharacter(hh, bh)))
      }
    }

    function kh(hh) {
      return xh.g.openMobLineup(hh)
    }
    xh.g.setDefaultHost((() => new Vh))
  },
  68763: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      FrontlineMvpLineup: () => nh
    });
    var xh = Bh(52),
      Vh = Bh(1326),
      kh = Bh.n(Vh),
      Oh = Bh(39863),
      vh = Bh(42646),
      Zh = Bh(42665),
      Rh = Bh(1364);
    const nh = (0, xh.memo)((function(hh) {
      let {
        players: bh,
        className: Bh
      } = hh;
      const Vh = (0, xh.useRef)(null),
        nh = (0, xh.useMemo)((() => bh.map((hh => {
          let {
            cosmetics: bh,
            size: Bh,
            heldGun: xh
          } = hh;
          return {
            cosmetics: bh,
            size: Bh,
            QJ: xh.name,
            animation: xh.aimed ? vh.c : vh.f
          }
        }))), [bh]),
        oh = function(hh) {
          const [bh, Bh] = (0, xh.useState)([]);
          return (0, xh.useEffect)((() => {
            Bh(hh.map((() => !1)));
            const bh = hh.map(((hh, bh) => {
              let {
                showAfterMs: xh
              } = hh;
              return window.setTimeout((() => {
                Bh((hh => hh.map(((hh, Bh) => hh || Bh === bh))))
              }), xh)
            }));
            return () => {
              for (const hh of bh) window.clearTimeout(hh)
            }
          }), [hh]), bh
        }(bh),
        Wh = (0, xh.useMemo)((() => ({
          figures: nh,
          shown: oh
        })), [nh, oh]);
      return (0, Zh.d)(Vh, Oh.f, Wh), (0, Rh.jsx)("div", {
        className: kh()("MobPreview", Bh),
        ref: Vh
      })
    }))
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);