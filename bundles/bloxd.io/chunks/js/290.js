export const id = 290;
export const ids = [290];
export const modules = {
  42167: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Wi
    });
    var ei = Ui(80),
      Ri = Ui(6035);

    function Wi(ii, ui, Ui) {
      const Wi = (0, ei.useRef)(null),
        {
          width: mi,
          height: li
        } = (0, Ri.b)(ii);
      (0, ei.useEffect)((() => {
        const Ui = ui(ii.current);
        return Wi.current = Ui, () => {
          Ui.close(), Wi.current = null
        }
      }), [ii, ui]), (0, ei.useEffect)((() => {
        mi <= 0 || li <= 0 || Wi.current.resize(mi, li)
      }), [mi, li]), (0, ei.useEffect)((() => {
        Wi.current.show(Ui)
      }), [Ui])
    }
  },
  42145: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Pi,
      f: () => Si,
      j: () => Gi
    });
    var ei = Ui(42159),
      Ri = Ui(42154);

    function Wi(ii, ui) {
      let [Ui, ei, Ri] = ii;
      return [0, .5, 1].map((ii => ({
        timeFraction: ii,
        rotation: {
          Fe: "catmull-rom-spline",
          point: [Ui, ei, Ri + (.5 === ii ? ui : 0)]
        }
      })))
    }

    function mi(ii, ui, Ui) {
      return {
        Ne: 3200,
        loop: !0,
        Ke: {
          Root: {
            timeline: [0, .5, 1].map((ii => ({
              timeFraction: ii,
              position: {
                Fe: "catmull-rom-spline",
                point: [0, .5 === ii ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((ii => ({
              timeFraction: ii,
              rotation: {
                Fe: "catmull-rom-spline",
                point: [0, .25 === ii ? .12 : .75 === ii ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: Wi(ii, Ui)
          },
          ArmRightMesh: {
            timeline: Wi(ui, -Ui)
          }
        }
      }
    }
    const li = mi([0, 0, 0], [0, 0, 0], .07),
      Gi = (0, Ri.d)((0, ei.d)(li), "mobIdle"),
      Ii = mi([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      vi = mi([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      Si = (0, Ri.d)((0, ei.d)(Ii), "gunReady"),
      Pi = (0, Ri.d)((0, ei.d)(vi), "gunAimed")
  },
  39391: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Wi,
      e: () => Ii
    });
    var ei = Ui(2067),
      Ri = Ui(4785);

    function Wi(ii) {
      var ui;
      return {
        ...Ri.e.store,
        yaw: Ri.e.store.yaw + (null !== (ui = ei.b[ii].previewYaw) && void 0 !== ui ? ui : 0)
      }
    }

    function mi(ii, ui) {
      ii instanceof Promise ? ii.then(ui).catch((ii => {
        console.error("Couldn't open the preview", ii)
      })) : ui(ii)
    }
    class li {
      constructor(ii) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, mi(ii, (ii => {
          this.closed ? ii.close() : (this.opened = ii, null !== this.size && ii.resize(this.size.width, this.size.height), null !== this.view && ii.show(this.view))
        }))
      }
      show(ii) {
        var ui;
        this.view = ii, null === (ui = this.opened) || void 0 === ui || ui.show(ii)
      }
      resize(ii, ui) {
        var Ui;
        this.size = {
          width: ii,
          height: ui
        }, null === (Ui = this.opened) || void 0 === Ui || Ui.resize(ii, ui)
      }
      close() {
        var ii;
        this.closed = !0, null === (ii = this.opened) || void 0 === ii || ii.close(), this.opened = null
      }
    }
    class Gi {
      constructor(ii) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(ii).then((ii => ii.ready)), mi(ii, (ii => {
          if (this.closed) ii.close();
          else {
            this.opened = ii, null !== this.size && ii.resize(...this.size);
            for (const [ui, Ui] of this.cosmetics) ii.setCosmetic(ui, Ui);
            null !== this.armour && ii.setArmour(this.armour), this.still && ii.setStill(!0), this.sceneShown && ii.showScene(!0), this.parked && ii.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ii, ui;
        return null !== (ii = null === (ui = this.opened) || void 0 === ui ? void 0 : ui.isReady()) && void 0 !== ii && ii
      }
      setCosmetic(ii, ui) {
        var Ui;
        this.cosmetics.set(ii, ui), null === (Ui = this.opened) || void 0 === Ui || Ui.setCosmetic(ii, ui)
      }
      setNametag(ii) {
        var ui;
        null === (ui = this.opened) || void 0 === ui || ui.setNametag(ii)
      }
      playEmote(ii) {
        var ui;
        null === (ui = this.opened) || void 0 === ui || ui.playEmote(ii)
      }
      setArmour(ii) {
        var ui;
        this.armour = ii, null === (ui = this.opened) || void 0 === ui || ui.setArmour(ii)
      }
      showScene(ii) {
        var ui;
        this.sceneShown = ii, null === (ui = this.opened) || void 0 === ui || ui.showScene(ii)
      }
      setParked(ii) {
        var ui;
        this.parked = ii, null === (ui = this.opened) || void 0 === ui || ui.setParked(ii)
      }
      setStill(ii) {
        var ui;
        this.still = ii, null === (ui = this.opened) || void 0 === ui || ui.setStill(ii)
      }
      setOrbit(ii) {
        var ui;
        null === (ui = this.opened) || void 0 === ui || ui.setOrbit(ii)
      }
      resetCamera() {
        var ii;
        null === (ii = this.opened) || void 0 === ii || ii.resetCamera()
      }
      setZoom(ii) {
        var ui;
        null === (ui = this.opened) || void 0 === ui || ui.setZoom(ii)
      }
      async untilDrawn(ii) {
        var ui;
        await this.ready, await (null === (ui = this.opened) || void 0 === ui ? void 0 : ui.untilDrawn(ii))
      }
      async untilShown() {
        var ii, ui;
        await this.ready, await (null === (ii = this.opened) || void 0 === ii || null === (ui = ii.untilShown) || void 0 === ui ? void 0 : ui.call(ii))
      }
      drawWaitState() {
        var ii, ui, Ui;
        return null === this.opened ? {
          opened: "false"
        } : null !== (ii = null === (ui = (Ui = this.opened).drawWaitState) || void 0 === ui ? void 0 : ui.call(Ui)) && void 0 !== ii ? ii : {}
      }
      cantDraw() {
        var ii, ui, Ui;
        return null !== (ii = null === (ui = this.opened) || void 0 === ui || null === (Ui = ui.cantDraw) || void 0 === Ui ? void 0 : Ui.call(ui)) && void 0 !== ii && ii
      }
      resize() {
        for (var ii, ui = arguments.length, Ui = new Array(ui), ei = 0; ei < ui; ei++) Ui[ei] = arguments[ei];
        this.size = Ui, null === (ii = this.opened) || void 0 === ii || ii.resize(...Ui)
      }
      close() {
        var ii;
        this.closed = !0, null === (ii = this.opened) || void 0 === ii || ii.close(), this.opened = null
      }
    }
    const Ii = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(ii) {
        this.host = ii
      }
      setDefaultHost(ii) {
        this.makeDefault = ii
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
      openMob(ii) {
        return new li(this.current().openMob(ii))
      }
      openPet(ii) {
        return new li(this.current().openPet(ii))
      }
      openMobLineup(ii) {
        return new li(this.current().openMobLineup(ii))
      }
      client() {
        return this.current().client
      }
      openCharacter(ii, ui) {
        return new Gi(this.current().openCharacter(ii, ui))
      }
    }
  },
  39387: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => ei.c,
      e: () => Wi,
      i: () => ei.e
    });
    var ei = Ui(39391);
    class Ri {
      constructor() {
        this.client = "wasm"
      }
      open(ii) {
        return Ui.e(231).then((() => Ui(13439))).then((ii => ii.loadWasmPreviews())).then((() => {
          const ui = ei.e.hostNow();
          if (ui === this) throw new Error("the wasm client's previews set no host");
          return ii(ui)
        }))
      }
      openMob(ii) {
        return this.open((ui => ui.openMob(ii)))
      }
      openPet(ii) {
        return this.open((ui => ui.openPet(ii)))
      }
      openMobLineup(ii) {
        return this.open((ui => ui.openMobLineup(ii)))
      }
      openCharacter(ii, ui) {
        return this.open((Ui => Ui.openCharacter(ii, ui)))
      }
    }

    function Wi(ii) {
      return ei.e.openMobLineup(ii)
    }
    ei.e.setDefaultHost((() => new Ri))
  },
  68060: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      FrontlineMvpLineup: () => vi
    });
    var ei = Ui(80),
      Ri = Ui(1320),
      Wi = Ui.n(Ri),
      mi = Ui(39387),
      li = Ui(42145),
      Gi = Ui(42167),
      Ii = Ui(1366);
    const vi = (0, ei.memo)((function(ii) {
      let {
        players: ui,
        className: Ui
      } = ii;
      const Ri = (0, ei.useRef)(null),
        vi = (0, ei.useMemo)((() => ui.map((ii => {
          let {
            cosmetics: ui,
            size: Ui,
            heldGun: ei
          } = ii;
          return {
            cosmetics: ui,
            size: Ui,
            lH: ei.name,
            animation: ei.aimed ? li.b : li.f
          }
        }))), [ui]),
        Si = function(ii) {
          const [ui, Ui] = (0, ei.useState)([]);
          return (0, ei.useEffect)((() => {
            Ui(ii.map((() => !1)));
            const ui = ii.map(((ii, ui) => {
              let {
                showAfterMs: ei
              } = ii;
              return window.setTimeout((() => {
                Ui((ii => ii.map(((ii, Ui) => ii || Ui === ui))))
              }), ei)
            }));
            return () => {
              for (const ii of ui) window.clearTimeout(ii)
            }
          }), [ii]), ui
        }(ui),
        Pi = (0, ei.useMemo)((() => ({
          figures: vi,
          shown: Si
        })), [vi, Si]);
      return (0, Gi.d)(Ri, mi.e, Pi), (0, Ii.jsx)("div", {
        className: Wi()("MobPreview", Ui),
        ref: Ri
      })
    }))
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);