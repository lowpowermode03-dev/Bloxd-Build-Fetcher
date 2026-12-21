export const id = 327;
export const ids = [327];
export const modules = {
  42581: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      playDocsSound: () => DE
    });
    var uE = XE(7917),
      OE = XE(13259),
      pE = XE(1547),
      lE = XE(13256);
    const UE = new Map;

    function DE(EE, mE, XE, DE, qE) {
      let CE, IE = 0;
      if (mE) CE = new uE.Howl({
        src: [`${pE.clientSideServerUrls.staticUrl}/sounds/music/${EE}.mp3`],
        html5: !0,
        volume: XE
      });
      else {
        const mE = (0, OE.k)(EE);
        IE = mE.ms / 1e3, CE = UE.get(EE), CE || (CE = new uE.Howl({
          src: [...mE.src],
          volume: 1
        }), UE.set(EE, CE))
      }
      const cE = mE ? CE.play() : CE.play(lE.b);
      (0, lE.f)(CE, XE, cE), DE > 0 && CE.seek(DE, cE);
      const LE = () => {
        const EE = CE.duration();
        return mE || EE > 0 ? EE : IE
      };
      let ME = !1;
      const eE = EE => {
          ME || (ME = !0, CE.off("play", AE, cE), CE.off("end", PE, cE), CE.off("loaderror", JE), CE.off("playerror", oE, cE), mE && CE.unload(), qE.onEnd(EE))
        },
        AE = () => {
          qE.onPlay(LE())
        },
        PE = () => {
          eE(!1)
        },
        oE = (mE, XE) => {
          console.error(`Could not play docs sound ${EE}`, XE), eE(!0)
        },
        JE = (XE, uE) => {
          mE || UE.get(EE) !== CE || (UE.delete(EE), CE.unload()), oE(XE, uE)
        };
      return CE.on("play", AE, cE), CE.once("end", PE, cE), CE.once("loaderror", JE), CE.once("playerror", oE, cE), {
        pause: () => {
          CE.pause(cE)
        },
        resume: () => {
          CE.play(cE)
        },
        seek: EE => {
          const mE = LE(),
            XE = Math.max(EE, 0);
          CE.seek(mE > 0 ? Math.min(XE, mE) : XE, cE)
        },
        Fy: () => {
          const EE = CE.seek(cE);
          return "number" === typeof EE ? Math.max(0, EE) : 0
        },
        getDuration: LE,
        setVolume: EE => {
          (0, lE.f)(CE, EE, cE)
        },
        stop: () => {
          ME || (CE.stop(cE), eE(!1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);