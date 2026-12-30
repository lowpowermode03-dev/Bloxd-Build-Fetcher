export const id = 337;
export const ids = [337];
export const modules = {
  43491: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      playDocsSound: () => Ww
    });
    var sw = xw(8592),
      Kw = xw(14125),
      ow = xw(1584),
      vw = xw(14115);
    const Ow = new Map;

    function Ww(ww, dw, xw, Ww, Sw) {
      let Cw, Hw = 0;
      if (dw) Cw = new sw.Howl({
        src: [`${ow.clientSideServerUrls.staticUrl}/sounds/music/${ww}.mp3`],
        html5: !0,
        volume: xw
      });
      else {
        const dw = (0, Kw.q)(ww);
        Hw = dw.ms / 1e3, Cw = Ow.get(ww), Cw || (Cw = new sw.Howl({
          src: [...dw.src],
          volume: 1
        }), Ow.set(ww, Cw))
      }
      const bw = dw ? Cw.play() : Cw.play(vw.c);
      (0, vw.d)(Cw, xw, bw), Ww > 0 && Cw.seek(Ww, bw);
      const mw = () => {
        const ww = Cw.duration();
        return dw || ww > 0 ? ww : Hw
      };
      let Dw = !1;
      const Yw = ww => {
          Dw || (Dw = !0, Cw.off("play", tw, bw), Cw.off("end", Mw, bw), Cw.off("loaderror", Vw), Cw.off("playerror", nw, bw), dw && Cw.unload(), Sw.onEnd(ww))
        },
        tw = () => {
          Sw.onPlay(mw())
        },
        Mw = () => {
          Yw(!1)
        },
        nw = (dw, xw) => {
          console.error(`Could not play docs sound ${ww}`, xw), Yw(!0)
        },
        Vw = (xw, sw) => {
          dw || Ow.get(ww) !== Cw || (Ow.delete(ww), Cw.unload()), nw(xw, sw)
        };
      return Cw.on("play", tw, bw), Cw.once("end", Mw, bw), Cw.once("loaderror", Vw), Cw.once("playerror", nw, bw), {
        pause: () => {
          Cw.pause(bw)
        },
        resume: () => {
          Cw.play(bw)
        },
        seek: ww => {
          const dw = mw(),
            xw = Math.max(ww, 0);
          Cw.seek(dw > 0 ? Math.min(xw, dw) : xw, bw)
        },
        yI: () => {
          const ww = Cw.seek(bw);
          return "number" === typeof ww ? Math.max(0, ww) : 0
        },
        getDuration: mw,
        setVolume: ww => {
          (0, vw.d)(Cw, ww, bw)
        },
        stop: () => {
          Dw || (Cw.stop(bw), Yw(!1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);