export const id = 337;
export const ids = [337];
export const modules = {
  43416: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      playDocsSound: () => Zh
    });
    var xh = Bh(8465),
      Vh = Bh(14148),
      kh = Bh(1473),
      Oh = Bh(14134);
    const vh = new Map;

    function Zh(hh, bh, Bh, Zh, Rh) {
      let nh, oh = 0;
      if (bh) nh = new xh.Howl({
        src: [`${kh.clientSideServerUrls.staticUrl}/sounds/music/${hh}.mp3`],
        html5: !0,
        volume: Bh
      });
      else {
        const bh = (0, Vh.r)(hh);
        oh = bh.ms / 1e3, nh = vh.get(hh), nh || (nh = new xh.Howl({
          src: [...bh.src],
          volume: 1
        }), vh.set(hh, nh))
      }
      const Wh = bh ? nh.play() : nh.play(Oh.c);
      (0, Oh.f)(nh, Bh, Wh), Zh > 0 && nh.seek(Zh, Wh);
      const Th = () => {
        const hh = nh.duration();
        return bh || hh > 0 ? hh : oh
      };
      let Hh = !1;
      const th = hh => {
          Hh || (Hh = !0, nh.off("play", fh, Wh), nh.off("end", Xh, Wh), nh.off("loaderror", mh), nh.off("playerror", Kh, Wh), bh && nh.unload(), Rh.onEnd(hh))
        },
        fh = () => {
          Rh.onPlay(Th())
        },
        Xh = () => {
          th(!1)
        },
        Kh = (bh, Bh) => {
          console.error(`Could not play docs sound ${hh}`, Bh), th(!0)
        },
        mh = (Bh, xh) => {
          bh || vh.get(hh) !== nh || (vh.delete(hh), nh.unload()), Kh(Bh, xh)
        };
      return nh.on("play", fh, Wh), nh.once("end", Xh, Wh), nh.once("loaderror", mh), nh.once("playerror", Kh, Wh), {
        pause: () => {
          nh.pause(Wh)
        },
        resume: () => {
          nh.play(Wh)
        },
        seek: hh => {
          const bh = Th(),
            Bh = Math.max(hh, 0);
          nh.seek(bh > 0 ? Math.min(Bh, bh) : Bh, Wh)
        },
        mC: () => {
          const hh = nh.seek(Wh);
          return "number" === typeof hh ? Math.max(0, hh) : 0
        },
        getDuration: Th,
        setVolume: hh => {
          (0, Oh.f)(nh, hh, Wh)
        },
        stop: () => {
          Hh || (nh.stop(Wh), th(!1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);