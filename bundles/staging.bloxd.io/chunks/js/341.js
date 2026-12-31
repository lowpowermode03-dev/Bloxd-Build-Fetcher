export const id = 341;
export const ids = [341];
export const modules = {
  43982: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      playDocsSound: () => sU
    });
    var EU = aU(8734),
      cU = aU(14390),
      XU = aU(1577),
      dU = aU(14382);
    const HU = new Map;

    function sU(UU, pU, aU, sU, hU) {
      let DU, vU = 0;
      if (pU) DU = new EU.Howl({
        src: [`${XU.clientSideServerUrls.staticUrl}/sounds/music/${UU}.mp3`],
        html5: !0,
        volume: aU
      });
      else {
        const pU = (0, cU.u)(UU);
        vU = pU.ms / 1e3, DU = HU.get(UU), DU || (DU = new EU.Howl({
          src: [...pU.src],
          volume: 1
        }), HU.set(UU, DU))
      }
      const AU = pU ? DU.play() : (0, dU.b)(DU, aU);
      sU > 0 && DU.seek(sU, AU);
      const nU = () => {
        const UU = DU.duration();
        return pU || UU > 0 ? UU : vU
      };
      let MU = !1;
      const KU = UU => {
          MU || (MU = !0, DU.off("play", VU, AU), DU.off("end", bU, AU), DU.off("loaderror", rU), DU.off("playerror", CU, AU), pU && DU.unload(), hU.onEnd(UU))
        },
        VU = () => {
          hU.onPlay(nU())
        },
        bU = () => {
          KU(!1)
        },
        CU = (pU, aU) => {
          console.error(`Could not play docs sound ${UU}`, aU), KU(!0)
        },
        rU = (aU, EU) => {
          pU || HU.get(UU) !== DU || (HU.delete(UU), DU.unload()), CU(aU, EU)
        };
      return DU.on("play", VU, AU), DU.once("end", bU, AU), DU.once("loaderror", rU), DU.once("playerror", CU, AU), {
        pause: () => {
          DU.pause(AU)
        },
        resume: () => {
          DU.play(AU)
        },
        seek: UU => {
          const pU = nU(),
            aU = Math.max(UU, 0);
          DU.seek(pU > 0 ? Math.min(aU, pU) : aU, AU)
        },
        uC: () => {
          const UU = DU.seek(AU);
          return "number" === typeof UU ? Math.max(0, UU) : 0
        },
        getDuration: nU,
        setVolume: UU => {
          (0, dU.c)(DU, UU, AU)
        },
        stop: () => {
          MU || (DU.stop(AU), KU(!1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);