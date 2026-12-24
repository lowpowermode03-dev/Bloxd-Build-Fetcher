export const id = 334;
export const ids = [334];
export const modules = {
  42961: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      playDocsSound: () => Gi
    });
    var ei = Ui(8195),
      Ri = Ui(13801),
      Wi = Ui(1478),
      mi = Ui(13794);
    const li = new Map;

    function Gi(ii, ui, Ui, Gi, Ii) {
      let vi, Si = 0;
      if (ui) vi = new ei.Howl({
        src: [`${Wi.clientSideServerUrls.staticUrl}/sounds/music/${ii}.mp3`],
        html5: !0,
        volume: Ui
      });
      else {
        const ui = (0, Ri.n)(ii);
        Si = ui.ms / 1e3, vi = li.get(ii), vi || (vi = new ei.Howl({
          src: [...ui.src],
          volume: 1
        }), li.set(ii, vi))
      }
      const Pi = ui ? vi.play() : vi.play(mi.b);
      (0, mi.c)(vi, Ui, Pi), Gi > 0 && vi.seek(Gi, Pi);
      const Di = () => {
        const ii = vi.duration();
        return ui || ii > 0 ? ii : Si
      };
      let Zi = !1;
      const Xi = ii => {
          Zi || (Zi = !0, vi.off("play", Qi, Pi), vi.off("end", zi, Pi), vi.off("loaderror", di), vi.off("playerror", Yi, Pi), ui && vi.unload(), Ii.onEnd(ii))
        },
        Qi = () => {
          Ii.onPlay(Di())
        },
        zi = () => {
          Xi(!1)
        },
        Yi = (ui, Ui) => {
          console.error(`Could not play docs sound ${ii}`, Ui), Xi(!0)
        },
        di = (Ui, ei) => {
          ui || li.get(ii) !== vi || (li.delete(ii), vi.unload()), Yi(Ui, ei)
        };
      return vi.on("play", Qi, Pi), vi.once("end", zi, Pi), vi.once("loaderror", di), vi.once("playerror", Yi, Pi), {
        pause: () => {
          vi.pause(Pi)
        },
        resume: () => {
          vi.play(Pi)
        },
        seek: ii => {
          const ui = Di(),
            Ui = Math.max(ii, 0);
          vi.seek(ui > 0 ? Math.min(Ui, ui) : Ui, Pi)
        },
        bY: () => {
          const ii = vi.seek(Pi);
          return "number" === typeof ii ? Math.max(0, ii) : 0
        },
        getDuration: Di,
        setVolume: ii => {
          (0, mi.c)(vi, ii, Pi)
        },
        stop: () => {
          Zi || (vi.stop(Pi), Xi(!1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);