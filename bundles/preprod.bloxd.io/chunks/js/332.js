export const id = 332;
export const ids = [332];
export const modules = {
  42984: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      playDocsSound: () => yV
    });
    var kV = FV(7941),
      iV = FV(13507),
      lV = FV(1572),
      fV = FV(13505);
    const KV = new Map;

    function yV(VV, GV, FV, yV, IV) {
      let dV, XV = 0;
      if (GV) dV = new kV.Howl({
        src: [`${lV.clientSideServerUrls.staticUrl}/sounds/music/${VV}.mp3`],
        html5: !0,
        volume: FV
      });
      else {
        const GV = (0, iV.v)(VV);
        XV = GV.ms / 1e3, dV = KV.get(VV), dV || (dV = new kV.Howl({
          src: [...GV.src],
          volume: 1
        }), KV.set(VV, dV))
      }
      const MV = GV ? dV.play() : dV.play(fV.d);
      (0, fV.f)(dV, FV, MV), yV > 0 && dV.seek(yV, MV);
      const LV = () => {
        const VV = dV.duration();
        return GV || VV > 0 ? VV : XV
      };
      let jV = !1;
      const RV = VV => {
          jV || (jV = !0, dV.off("play", eV, MV), dV.off("end", gV, MV), dV.off("loaderror", wV), dV.off("playerror", YV, MV), GV && dV.unload(), IV.onEnd(VV))
        },
        eV = () => {
          IV.onPlay(LV())
        },
        gV = () => {
          RV(!1)
        },
        YV = (GV, FV) => {
          console.error(`Could not play docs sound ${VV}`, FV), RV(!0)
        },
        wV = (FV, kV) => {
          GV || KV.get(VV) !== dV || (KV.delete(VV), dV.unload()), YV(FV, kV)
        };
      return dV.on("play", eV, MV), dV.once("end", gV, MV), dV.once("loaderror", wV), dV.once("playerror", YV, MV), {
        pause: () => {
          dV.pause(MV)
        },
        resume: () => {
          dV.play(MV)
        },
        seek: VV => {
          const GV = LV(),
            FV = Math.max(VV, 0);
          dV.seek(GV > 0 ? Math.min(FV, GV) : FV, MV)
        },
        Yq: () => {
          const VV = dV.seek(MV);
          return "number" === typeof VV ? Math.max(0, VV) : 0
        },
        getDuration: LV,
        setVolume: VV => {
          (0, fV.f)(dV, VV, MV)
        },
        stop: () => {
          jV || (dV.stop(MV), RV(!1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);