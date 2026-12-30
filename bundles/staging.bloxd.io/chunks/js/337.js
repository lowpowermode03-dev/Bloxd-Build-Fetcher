export const id = 337;
export const ids = [337];
export const modules = {
  43763: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      playDocsSound: () => Pm
    });
    var dm = Um(8652),
      xm = Um(14223),
      Am = Um(1478),
      Dm = Um(14212);
    const Bm = new Map;

    function Pm(mm, Hm, Um, Pm, Lm) {
      let Fm, hm = 0;
      if (Hm) Fm = new dm.Howl({
        src: [`${Am.clientSideServerUrls.staticUrl}/sounds/music/${mm}.mp3`],
        html5: !0,
        volume: Um
      });
      else {
        const Hm = (0, xm.u)(mm);
        hm = Hm.ms / 1e3, Fm = Bm.get(mm), Fm || (Fm = new dm.Howl({
          src: [...Hm.src],
          volume: 1
        }), Bm.set(mm, Fm))
      }
      const bm = Hm ? Fm.play() : Fm.play(Dm.e);
      (0, Dm.i)(Fm, Um, bm), Pm > 0 && Fm.seek(Pm, bm);
      const am = () => {
        const mm = Fm.duration();
        return Hm || mm > 0 ? mm : hm
      };
      let km = !1;
      const Rm = mm => {
          km || (km = !0, Fm.off("play", lm, bm), Fm.off("end", Im, bm), Fm.off("loaderror", sm), Fm.off("playerror", Nm, bm), Hm && Fm.unload(), Lm.onEnd(mm))
        },
        lm = () => {
          Lm.onPlay(am())
        },
        Im = () => {
          Rm(!1)
        },
        Nm = (Hm, Um) => {
          console.error(`Could not play docs sound ${mm}`, Um), Rm(!0)
        },
        sm = (Um, dm) => {
          Hm || Bm.get(mm) !== Fm || (Bm.delete(mm), Fm.unload()), Nm(Um, dm)
        };
      return Fm.on("play", lm, bm), Fm.once("end", Im, bm), Fm.once("loaderror", sm), Fm.once("playerror", Nm, bm), {
        pause: () => {
          Fm.pause(bm)
        },
        resume: () => {
          Fm.play(bm)
        },
        seek: mm => {
          const Hm = am(),
            Um = Math.max(mm, 0);
          Fm.seek(Hm > 0 ? Math.min(Um, Hm) : Um, bm)
        },
        zN: () => {
          const mm = Fm.seek(bm);
          return "number" === typeof mm ? Math.max(0, mm) : 0
        },
        getDuration: am,
        setVolume: mm => {
          (0, Dm.i)(Fm, mm, bm)
        },
        stop: () => {
          km || (Fm.stop(bm), Rm(!1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);