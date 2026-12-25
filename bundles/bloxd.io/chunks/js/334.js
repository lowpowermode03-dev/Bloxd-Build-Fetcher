export const id = 334;
export const ids = [334];
export const modules = {
  43051: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      playDocsSound: () => Yt
    });
    var kt = Bt(8159),
      St = Bt(13672),
      Nt = Bt(1465),
      gt = Bt(13665);
    const Lt = new Map;

    function Yt(tt, rt, Bt, Yt, Dt) {
      let dt, xt = 0;
      if (rt) dt = new kt.Howl({
        src: [`${Nt.clientSideServerUrls.staticUrl}/sounds/music/${tt}.mp3`],
        html5: !0,
        volume: Bt
      });
      else {
        const rt = (0, St.v)(tt);
        xt = rt.ms / 1e3, dt = Lt.get(tt), dt || (dt = new kt.Howl({
          src: [...rt.src],
          volume: 1
        }), Lt.set(tt, dt))
      }
      const nt = rt ? dt.play() : dt.play(gt.e);
      (0, gt.f)(dt, Bt, nt), Yt > 0 && dt.seek(Yt, nt);
      const Ut = () => {
        const tt = dt.duration();
        return rt || tt > 0 ? tt : xt
      };
      let Mt = !1;
      const it = tt => {
          Mt || (Mt = !0, dt.off("play", Wt, nt), dt.off("end", ft, nt), dt.off("loaderror", Zt), dt.off("playerror", Kt, nt), rt && dt.unload(), Dt.onEnd(tt))
        },
        Wt = () => {
          Dt.onPlay(Ut())
        },
        ft = () => {
          it(!1)
        },
        Kt = (rt, Bt) => {
          console.error(`Could not play docs sound ${tt}`, Bt), it(!0)
        },
        Zt = (Bt, kt) => {
          rt || Lt.get(tt) !== dt || (Lt.delete(tt), dt.unload()), Kt(Bt, kt)
        };
      return dt.on("play", Wt, nt), dt.once("end", ft, nt), dt.once("loaderror", Zt), dt.once("playerror", Kt, nt), {
        pause: () => {
          dt.pause(nt)
        },
        resume: () => {
          dt.play(nt)
        },
        seek: tt => {
          const rt = Ut(),
            Bt = Math.max(tt, 0);
          dt.seek(rt > 0 ? Math.min(Bt, rt) : Bt, nt)
        },
        wZ: () => {
          const tt = dt.seek(nt);
          return "number" === typeof tt ? Math.max(0, tt) : 0
        },
        getDuration: Ut,
        setVolume: tt => {
          (0, gt.f)(dt, tt, nt)
        },
        stop: () => {
          Mt || (dt.stop(nt), it(!1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);