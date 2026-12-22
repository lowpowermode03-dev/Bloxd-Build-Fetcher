export const id = 290;
export const ids = [290];
export const modules = {
  42047: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => ck
    });
    var Qk = Gk(68),
      hk = Gk(5760);

    function ck(kk, mk, Gk) {
      const ck = (0, Qk.useRef)(null),
        {
          width: xk,
          height: Hk
        } = (0, hk.b)(kk);
      (0, Qk.useEffect)((() => {
        const Gk = mk(kk.current);
        return ck.current = Gk, () => {
          Gk.close(), ck.current = null
        }
      }), [kk, mk]), (0, Qk.useEffect)((() => {
        xk <= 0 || Hk <= 0 || ck.current.resize(xk, Hk)
      }), [xk, Hk]), (0, Qk.useEffect)((() => {
        ck.current.show(Gk)
      }), [Gk])
    }
  },
  42033: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Mk,
      g: () => jk,
      j: () => Jk
    });
    var Qk = Gk(42040),
      hk = Gk(42037);

    function ck(kk, mk) {
      let [Gk, Qk, hk] = kk;
      return [0, .5, 1].map((kk => ({
        timeFraction: kk,
        rotation: {
          Nc: "catmull-rom-spline",
          point: [Gk, Qk, hk + (.5 === kk ? mk : 0)]
        }
      })))
    }

    function xk(kk, mk, Gk) {
      return {
        Oc: 3200,
        loop: !0,
        bc: {
          Root: {
            timeline: [0, .5, 1].map((kk => ({
              timeFraction: kk,
              position: {
                Nc: "catmull-rom-spline",
                point: [0, .5 === kk ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((kk => ({
              timeFraction: kk,
              rotation: {
                Nc: "catmull-rom-spline",
                point: [0, .25 === kk ? .12 : .75 === kk ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: ck(kk, Gk)
          },
          ArmRightMesh: {
            timeline: ck(mk, -Gk)
          }
        }
      }
    }
    const Hk = xk([0, 0, 0], [0, 0, 0], .07),
      Jk = (0, hk.b)((0, Qk.b)(Hk), "mobIdle"),
      dk = xk([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      Zk = xk([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      jk = (0, hk.b)((0, Qk.b)(dk), "gunReady"),
      Mk = (0, hk.b)((0, Qk.b)(Zk), "gunAimed")
  },
  39223: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => ck,
      d: () => dk
    });
    var Qk = Gk(2024),
      hk = Gk(4504);

    function ck(kk) {
      var mk;
      return {
        ...hk.e.store,
        yaw: hk.e.store.yaw + (null !== (mk = Qk.c[kk].previewYaw) && void 0 !== mk ? mk : 0)
      }
    }

    function xk(kk, mk) {
      kk instanceof Promise ? kk.then(mk).catch((kk => {
        console.error("Couldn't open the preview", kk)
      })) : mk(kk)
    }
    class Hk {
      constructor(kk) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, xk(kk, (kk => {
          this.closed ? kk.close() : (this.opened = kk, null !== this.size && kk.resize(this.size.width, this.size.height), null !== this.view && kk.show(this.view))
        }))
      }
      show(kk) {
        var mk;
        this.view = kk, null === (mk = this.opened) || void 0 === mk || mk.show(kk)
      }
      resize(kk, mk) {
        var Gk;
        this.size = {
          width: kk,
          height: mk
        }, null === (Gk = this.opened) || void 0 === Gk || Gk.resize(kk, mk)
      }
      close() {
        var kk;
        this.closed = !0, null === (kk = this.opened) || void 0 === kk || kk.close(), this.opened = null
      }
    }
    class Jk {
      constructor(kk) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(kk).then((kk => kk.ready)), xk(kk, (kk => {
          if (this.closed) kk.close();
          else {
            this.opened = kk, null !== this.size && kk.resize(...this.size);
            for (const [mk, Gk] of this.cosmetics) kk.setCosmetic(mk, Gk);
            null !== this.armour && kk.setArmour(this.armour), this.still && kk.setStill(!0), this.sceneShown && kk.showScene(!0), this.parked && kk.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var kk, mk;
        return null !== (kk = null === (mk = this.opened) || void 0 === mk ? void 0 : mk.isReady()) && void 0 !== kk && kk
      }
      setCosmetic(kk, mk) {
        var Gk;
        this.cosmetics.set(kk, mk), null === (Gk = this.opened) || void 0 === Gk || Gk.setCosmetic(kk, mk)
      }
      setNametag(kk) {
        var mk;
        null === (mk = this.opened) || void 0 === mk || mk.setNametag(kk)
      }
      playEmote(kk) {
        var mk;
        null === (mk = this.opened) || void 0 === mk || mk.playEmote(kk)
      }
      setArmour(kk) {
        var mk;
        this.armour = kk, null === (mk = this.opened) || void 0 === mk || mk.setArmour(kk)
      }
      showScene(kk) {
        var mk;
        this.sceneShown = kk, null === (mk = this.opened) || void 0 === mk || mk.showScene(kk)
      }
      setParked(kk) {
        var mk;
        this.parked = kk, null === (mk = this.opened) || void 0 === mk || mk.setParked(kk)
      }
      setStill(kk) {
        var mk;
        this.still = kk, null === (mk = this.opened) || void 0 === mk || mk.setStill(kk)
      }
      setOrbit(kk) {
        var mk;
        null === (mk = this.opened) || void 0 === mk || mk.setOrbit(kk)
      }
      resetCamera() {
        var kk;
        null === (kk = this.opened) || void 0 === kk || kk.resetCamera()
      }
      setZoom(kk) {
        var mk;
        null === (mk = this.opened) || void 0 === mk || mk.setZoom(kk)
      }
      async untilDrawn(kk) {
        var mk;
        await this.ready, await (null === (mk = this.opened) || void 0 === mk ? void 0 : mk.untilDrawn(kk))
      }
      async untilShown() {
        var kk, mk;
        await this.ready, await (null === (kk = this.opened) || void 0 === kk || null === (mk = kk.untilShown) || void 0 === mk ? void 0 : mk.call(kk))
      }
      drawWaitState() {
        var kk, mk, Gk;
        return null === this.opened ? {
          opened: "false"
        } : null !== (kk = null === (mk = (Gk = this.opened).drawWaitState) || void 0 === mk ? void 0 : mk.call(Gk)) && void 0 !== kk ? kk : {}
      }
      cantDraw() {
        var kk, mk, Gk;
        return null !== (kk = null === (mk = this.opened) || void 0 === mk || null === (Gk = mk.cantDraw) || void 0 === Gk ? void 0 : Gk.call(mk)) && void 0 !== kk && kk
      }
      resize() {
        for (var kk, mk = arguments.length, Gk = new Array(mk), Qk = 0; Qk < mk; Qk++) Gk[Qk] = arguments[Qk];
        this.size = Gk, null === (kk = this.opened) || void 0 === kk || kk.resize(...Gk)
      }
      close() {
        var kk;
        this.closed = !0, null === (kk = this.opened) || void 0 === kk || kk.close(), this.opened = null
      }
    }
    const dk = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(kk) {
        this.host = kk
      }
      setDefaultHost(kk) {
        this.makeDefault = kk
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
      openMob(kk) {
        return new Hk(this.current().openMob(kk))
      }
      openPet(kk) {
        return new Hk(this.current().openPet(kk))
      }
      openMobLineup(kk) {
        return new Hk(this.current().openMobLineup(kk))
      }
      client() {
        return this.current().client
      }
      openCharacter(kk, mk) {
        return new Jk(this.current().openCharacter(kk, mk))
      }
    }
  },
  39215: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Qk.c,
      f: () => ck,
      g: () => Qk.d
    });
    var Qk = Gk(39223);
    class hk {
      constructor() {
        this.client = "wasm"
      }
      open(kk) {
        return Gk.e(228).then((() => Gk(13108))).then((kk => kk.loadWasmPreviews())).then((() => {
          const mk = Qk.d.hostNow();
          if (mk === this) throw new Error("the wasm client's previews set no host");
          return kk(mk)
        }))
      }
      openMob(kk) {
        return this.open((mk => mk.openMob(kk)))
      }
      openPet(kk) {
        return this.open((mk => mk.openPet(kk)))
      }
      openMobLineup(kk) {
        return this.open((mk => mk.openMobLineup(kk)))
      }
      openCharacter(kk, mk) {
        return this.open((Gk => Gk.openCharacter(kk, mk)))
      }
    }

    function ck(kk) {
      return Qk.d.openMobLineup(kk)
    }
    Qk.d.setDefaultHost((() => new hk))
  },
  68007: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      FrontlineMvpLineup: () => Zk
    });
    var Qk = Gk(68),
      hk = Gk(1291),
      ck = Gk.n(hk),
      xk = Gk(39215),
      Hk = Gk(42033),
      Jk = Gk(42047),
      dk = Gk(1322);
    const Zk = (0, Qk.memo)((function(kk) {
      let {
        players: mk,
        className: Gk
      } = kk;
      const hk = (0, Qk.useRef)(null),
        Zk = (0, Qk.useMemo)((() => mk.map((kk => {
          let {
            cosmetics: mk,
            size: Gk,
            heldGun: Qk
          } = kk;
          return {
            cosmetics: mk,
            size: Gk,
            eD: Qk.name,
            animation: Qk.aimed ? Hk.d : Hk.g
          }
        }))), [mk]),
        jk = function(kk) {
          const [mk, Gk] = (0, Qk.useState)([]);
          return (0, Qk.useEffect)((() => {
            Gk(kk.map((() => !1)));
            const mk = kk.map(((kk, mk) => {
              let {
                showAfterMs: Qk
              } = kk;
              return window.setTimeout((() => {
                Gk((kk => kk.map(((kk, Gk) => kk || Gk === mk))))
              }), Qk)
            }));
            return () => {
              for (const kk of mk) window.clearTimeout(kk)
            }
          }), [kk]), mk
        }(mk),
        Mk = (0, Qk.useMemo)((() => ({
          figures: Zk,
          shown: jk
        })), [Zk, jk]);
      return (0, Jk.b)(hk, xk.f, Mk), (0, dk.jsx)("div", {
        className: ck()("MobPreview", Gk),
        ref: hk
      })
    }))
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);