export const id = 295;
export const ids = [295];
export const modules = {
  42939: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => kD
    });
    var cD = aD(70),
      mD = aD(6387);

    function kD(DD, ED, aD) {
      const kD = (0, cD.useRef)(null),
        {
          width: TD,
          height: vD
        } = (0, mD.b)(DD);
      (0, cD.useEffect)((() => {
        const aD = ED(DD.current);
        return kD.current = aD, () => {
          aD.close(), kD.current = null
        }
      }), [DD, ED]), (0, cD.useEffect)((() => {
        TD <= 0 || vD <= 0 || kD.current.resize(TD, vD)
      }), [TD, vD]), (0, cD.useEffect)((() => {
        kD.current.show(aD)
      }), [aD])
    }
  },
  42927: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => yD,
      i: () => uD,
      j: () => nD
    });
    var cD = aD(42934),
      mD = aD(42930);

    function kD(DD, ED) {
      let [aD, cD, mD] = DD;
      return [0, .5, 1].map((DD => ({
        timeFraction: DD,
        rotation: {
          LD: "catmull-rom-spline",
          point: [aD, cD, mD + (.5 === DD ? ED : 0)]
        }
      })))
    }

    function TD(DD, ED, aD) {
      return {
        BD: 3200,
        loop: !0,
        RD: {
          Root: {
            timeline: [0, .5, 1].map((DD => ({
              timeFraction: DD,
              position: {
                LD: "catmull-rom-spline",
                point: [0, .5 === DD ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((DD => ({
              timeFraction: DD,
              rotation: {
                LD: "catmull-rom-spline",
                point: [0, .25 === DD ? .12 : .75 === DD ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: kD(DD, aD)
          },
          ArmRightMesh: {
            timeline: kD(ED, -aD)
          }
        }
      }
    }
    const vD = TD([0, 0, 0], [0, 0, 0], .07),
      nD = (0, mD.d)((0, cD.b)(vD), "mobIdle"),
      sD = TD([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      ID = TD([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      uD = (0, mD.d)((0, cD.b)(sD), "gunReady"),
      yD = (0, mD.d)((0, cD.b)(ID), "gunAimed")
  },
  40160: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => kD,
      f: () => sD
    });
    var cD = aD(2134),
      mD = aD(3814);

    function kD(DD) {
      var ED;
      return {
        ...mD.d.store,
        yaw: mD.d.store.yaw + (null !== (ED = cD.d[DD].previewYaw) && void 0 !== ED ? ED : 0)
      }
    }

    function TD(DD, ED) {
      DD instanceof Promise ? DD.then(ED).catch((DD => {
        console.error("Couldn't open the preview", DD)
      })) : ED(DD)
    }
    class vD {
      constructor(DD) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, TD(DD, (DD => {
          this.closed ? DD.close() : (this.opened = DD, null !== this.size && DD.resize(this.size.width, this.size.height), null !== this.view && DD.show(this.view))
        }))
      }
      show(DD) {
        var ED;
        this.view = DD, null === (ED = this.opened) || void 0 === ED || ED.show(DD)
      }
      resize(DD, ED) {
        var aD;
        this.size = {
          width: DD,
          height: ED
        }, null === (aD = this.opened) || void 0 === aD || aD.resize(DD, ED)
      }
      close() {
        var DD;
        this.closed = !0, null === (DD = this.opened) || void 0 === DD || DD.close(), this.opened = null
      }
    }
    class nD {
      constructor(DD) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(DD).then((DD => DD.ready)), TD(DD, (DD => {
          if (this.closed) DD.close();
          else {
            this.opened = DD, null !== this.size && DD.resize(...this.size);
            for (const [ED, aD] of this.cosmetics) DD.setCosmetic(ED, aD);
            null !== this.armour && DD.setArmour(this.armour), this.still && DD.setStill(!0), this.sceneShown && DD.showScene(!0), this.parked && DD.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var DD, ED;
        return null !== (DD = null === (ED = this.opened) || void 0 === ED ? void 0 : ED.isReady()) && void 0 !== DD && DD
      }
      setCosmetic(DD, ED) {
        var aD;
        this.cosmetics.set(DD, ED), null === (aD = this.opened) || void 0 === aD || aD.setCosmetic(DD, ED)
      }
      setNametag(DD) {
        var ED;
        null === (ED = this.opened) || void 0 === ED || ED.setNametag(DD)
      }
      playEmote(DD) {
        var ED;
        null === (ED = this.opened) || void 0 === ED || ED.playEmote(DD)
      }
      setArmour(DD) {
        var ED;
        this.armour = DD, null === (ED = this.opened) || void 0 === ED || ED.setArmour(DD)
      }
      showScene(DD) {
        var ED;
        this.sceneShown = DD, null === (ED = this.opened) || void 0 === ED || ED.showScene(DD)
      }
      setParked(DD) {
        var ED;
        this.parked = DD, null === (ED = this.opened) || void 0 === ED || ED.setParked(DD)
      }
      setStill(DD) {
        var ED;
        this.still = DD, null === (ED = this.opened) || void 0 === ED || ED.setStill(DD)
      }
      setOrbit(DD) {
        var ED;
        null === (ED = this.opened) || void 0 === ED || ED.setOrbit(DD)
      }
      resetCamera() {
        var DD;
        null === (DD = this.opened) || void 0 === DD || DD.resetCamera()
      }
      setZoom(DD) {
        var ED;
        null === (ED = this.opened) || void 0 === ED || ED.setZoom(DD)
      }
      async untilDrawn(DD) {
        var ED;
        await this.ready, await (null === (ED = this.opened) || void 0 === ED ? void 0 : ED.untilDrawn(DD))
      }
      async untilShown() {
        var DD, ED;
        await this.ready, await (null === (DD = this.opened) || void 0 === DD || null === (ED = DD.untilShown) || void 0 === ED ? void 0 : ED.call(DD))
      }
      lastShown() {
        var DD, ED;
        return null !== (DD = null === (ED = this.opened) || void 0 === ED ? void 0 : ED.lastShown()) && void 0 !== DD ? DD : null
      }
      drawWaitState() {
        var DD, ED, aD;
        return null === this.opened ? {
          opened: "false"
        } : null !== (DD = null === (ED = (aD = this.opened).drawWaitState) || void 0 === ED ? void 0 : ED.call(aD)) && void 0 !== DD ? DD : {}
      }
      cantDraw() {
        var DD, ED, aD;
        return null !== (DD = null === (ED = this.opened) || void 0 === ED || null === (aD = ED.cantDraw) || void 0 === aD ? void 0 : aD.call(ED)) && void 0 !== DD && DD
      }
      resize() {
        for (var DD, ED = arguments.length, aD = new Array(ED), cD = 0; cD < ED; cD++) aD[cD] = arguments[cD];
        this.size = aD, null === (DD = this.opened) || void 0 === DD || DD.resize(...aD)
      }
      close() {
        var DD;
        this.closed = !0, null === (DD = this.opened) || void 0 === DD || DD.close(), this.opened = null
      }
    }
    const sD = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(DD) {
        this.host = DD
      }
      setDefaultHost(DD) {
        this.makeDefault = DD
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
      openMob(DD) {
        return new vD(this.current().openMob(DD))
      }
      openPet(DD) {
        return new vD(this.current().openPet(DD))
      }
      openMobLineup(DD) {
        return new vD(this.current().openMobLineup(DD))
      }
      client() {
        return this.current().client
      }
      openCharacter(DD, ED) {
        return new nD(this.current().openCharacter(DD, ED))
      }
    }
  },
  40156: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => cD.d,
      h: () => kD,
      j: () => cD.f
    });
    var cD = aD(40160);
    class mD {
      constructor() {
        this.client = "wasm"
      }
      open(DD) {
        return aD.e(235).then((() => aD(13866))).then((DD => DD.loadWasmPreviews())).then((() => {
          const ED = cD.f.hostNow();
          if (ED === this) throw new Error("the wasm client's previews set no host");
          return DD(ED)
        }))
      }
      openMob(DD) {
        return this.open((ED => ED.openMob(DD)))
      }
      openPet(DD) {
        return this.open((ED => ED.openPet(DD)))
      }
      openMobLineup(DD) {
        return this.open((ED => ED.openMobLineup(DD)))
      }
      openCharacter(DD, ED) {
        return this.open((aD => aD.openCharacter(DD, ED)))
      }
    }

    function kD(DD) {
      return cD.f.openMobLineup(DD)
    }
    cD.f.setDefaultHost((() => new mD))
  },
  68937: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      FrontlineMvpLineup: () => ID
    });
    var cD = aD(70),
      mD = aD(1399),
      kD = aD.n(mD),
      TD = aD(40156),
      vD = aD(42927),
      nD = aD(42939),
      sD = aD(1435);
    const ID = (0, cD.memo)((function(DD) {
      let {
        players: ED,
        className: aD
      } = DD;
      const mD = (0, cD.useRef)(null),
        ID = (0, cD.useMemo)((() => ED.map((DD => {
          let {
            cosmetics: ED,
            size: aD,
            heldGun: cD
          } = DD;
          return {
            cosmetics: ED,
            size: aD,
            hG: cD.name,
            animation: cD.aimed ? vD.e : vD.i
          }
        }))), [ED]),
        uD = function(DD) {
          const [ED, aD] = (0, cD.useState)([]);
          return (0, cD.useEffect)((() => {
            aD(DD.map((() => !1)));
            const ED = DD.map(((DD, ED) => {
              let {
                showAfterMs: cD
              } = DD;
              return window.setTimeout((() => {
                aD((DD => DD.map(((DD, aD) => DD || aD === ED))))
              }), cD)
            }));
            return () => {
              for (const DD of ED) window.clearTimeout(DD)
            }
          }), [DD]), ED
        }(ED),
        yD = (0, cD.useMemo)((() => ({
          figures: ID,
          shown: uD
        })), [ID, uD]);
      return (0, nD.b)(mD, TD.h, yD), (0, sD.jsx)("div", {
        className: kD()("MobPreview", aD),
        ref: mD
      })
    }))
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);