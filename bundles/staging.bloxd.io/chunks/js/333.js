export const id = 333;
export const ids = [333];
export const modules = {
  42978: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      playDocsSound: () => fI
    });
    var AI = eI(7735),
      XI = eI(13280),
      aI = eI(1451),
      KI = eI(13274);
    const SI = new Map;

    function fI(II, LI, eI, fI, GI) {
      let uI, yI = 0;
      if (LI) uI = new AI.Howl({
        src: [`${aI.clientSideServerUrls.staticUrl}/sounds/music/${II}.mp3`],
        html5: !0,
        volume: eI
      });
      else {
        const LI = (0, XI.u)(II);
        yI = LI.ms / 1e3, uI = SI.get(II), uI || (uI = new AI.Howl({
          src: [...LI.src],
          volume: 1
        }), SI.set(II, uI))
      }
      const TI = LI ? uI.play() : uI.play(KI.c);
      (0, KI.d)(uI, eI, TI), fI > 0 && uI.seek(fI, TI);
      const HI = () => {
        const II = uI.duration();
        return LI || II > 0 ? II : yI
      };
      let vI = !1;
      const cI = II => {
          vI || (vI = !0, uI.off("play", JI, TI), uI.off("end", BI, TI), uI.off("loaderror", pI), uI.off("playerror", hI, TI), LI && uI.unload(), GI.onEnd(II))
        },
        JI = () => {
          GI.onPlay(HI())
        },
        BI = () => {
          cI(!1)
        },
        hI = (LI, eI) => {
          console.error(`Could not play docs sound ${II}`, eI), cI(!0)
        },
        pI = (eI, AI) => {
          LI || SI.get(II) !== uI || (SI.delete(II), uI.unload()), hI(eI, AI)
        };
      return uI.on("play", JI, TI), uI.once("end", BI, TI), uI.once("loaderror", pI), uI.once("playerror", hI, TI), {
        pause: () => {
          uI.pause(TI)
        },
        resume: () => {
          uI.play(TI)
        },
        seek: II => {
          const LI = HI(),
            eI = Math.max(II, 0);
          uI.seek(LI > 0 ? Math.min(eI, LI) : eI, TI)
        },
        uC: () => {
          const II = uI.seek(TI);
          return "number" === typeof II ? Math.max(0, II) : 0
        },
        getDuration: HI,
        setVolume: II => {
          (0, KI.d)(uI, II, TI)
        },
        stop: () => {
          vI || (uI.stop(TI), cI(!1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);