export const id = 339;
export const ids = [339];
export const modules = {
  43426: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      playDocsSound: () => Ym
    });
    var am = Qm(8598),
      Xm = Qm(14117),
      Om = Qm(1485),
      nm = Qm(14109);
    const gm = new Map;

    function Ym(mm, xm, Qm, Ym, cm) {
      let Km, ym = 0;
      if (xm) Km = new am.Howl({
        src: [`${Om.clientSideServerUrls.staticUrl}/sounds/music/${mm}.mp3`],
        html5: !0,
        volume: Qm
      });
      else {
        const xm = (0, Xm.s)(mm);
        ym = xm.ms / 1e3, Km = gm.get(mm), Km || (Km = new am.Howl({
          src: [...xm.src],
          volume: 1
        }), gm.set(mm, Km))
      }
      const em = xm ? Km.play() : (0, nm.e)(Km, Qm);
      Ym > 0 && Km.seek(Ym, em);
      const Fm = () => {
        const mm = Km.duration();
        return xm || mm > 0 ? mm : ym
      };
      let bm = !1;
      const Vm = mm => {
          bm || (bm = !0, Km.off("play", Dm, em), Km.off("end", um, em), Km.off("loaderror", tm), Km.off("playerror", Pm, em), xm && Km.unload(), cm.onEnd(mm))
        },
        Dm = () => {
          cm.onPlay(Fm())
        },
        um = () => {
          Vm(!1)
        },
        Pm = (xm, Qm) => {
          console.error(`Could not play docs sound ${mm}`, Qm), Vm(!0)
        },
        tm = (Qm, am) => {
          xm || gm.get(mm) !== Km || (gm.delete(mm), Km.unload()), Pm(Qm, am)
        };
      return Km.on("play", Dm, em), Km.once("end", um, em), Km.once("loaderror", tm), Km.once("playerror", Pm, em), {
        pause: () => {
          Km.pause(em)
        },
        resume: () => {
          Km.play(em)
        },
        seek: mm => {
          const xm = Fm(),
            Qm = Math.max(mm, 0);
          Km.seek(xm > 0 ? Math.min(Qm, xm) : Qm, em)
        },
        gJ: () => {
          const mm = Km.seek(em);
          return "number" === typeof mm ? Math.max(0, mm) : 0
        },
        getDuration: Fm,
        setVolume: mm => {
          (0, nm.f)(Km, mm, em)
        },
        stop: () => {
          bm || (Km.stop(em), Vm(!1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);