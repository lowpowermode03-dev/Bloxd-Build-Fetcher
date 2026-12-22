export const id = 333;
export const ids = [333];
export const modules = {
  43016: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      playDocsSound: () => Jk
    });
    var Qk = Gk(7847),
      hk = Gk(13480),
      ck = Gk(1439),
      xk = Gk(13473);
    const Hk = new Map;

    function Jk(kk, mk, Gk, Jk, dk) {
      let Zk, jk = 0;
      if (mk) Zk = new Qk.Howl({
        src: [`${ck.clientSideServerUrls.staticUrl}/sounds/music/${kk}.mp3`],
        html5: !0,
        volume: Gk
      });
      else {
        const mk = (0, hk.q)(kk);
        jk = mk.ms / 1e3, Zk = Hk.get(kk), Zk || (Zk = new Qk.Howl({
          src: [...mk.src],
          volume: 1
        }), Hk.set(kk, Zk))
      }
      const Mk = mk ? Zk.play() : Zk.play(xk.c);
      (0, xk.e)(Zk, Gk, Mk), Jk > 0 && Zk.seek(Jk, Mk);
      const nk = () => {
        const kk = Zk.duration();
        return mk || kk > 0 ? kk : jk
      };
      let ek = !1;
      const Xk = kk => {
          ek || (ek = !0, Zk.off("play", Uk, Mk), Zk.off("end", gk, Mk), Zk.off("loaderror", pk), Zk.off("playerror", lk, Mk), mk && Zk.unload(), dk.onEnd(kk))
        },
        Uk = () => {
          dk.onPlay(nk())
        },
        gk = () => {
          Xk(!1)
        },
        lk = (mk, Gk) => {
          console.error(`Could not play docs sound ${kk}`, Gk), Xk(!0)
        },
        pk = (Gk, Qk) => {
          mk || Hk.get(kk) !== Zk || (Hk.delete(kk), Zk.unload()), lk(Gk, Qk)
        };
      return Zk.on("play", Uk, Mk), Zk.once("end", gk, Mk), Zk.once("loaderror", pk), Zk.once("playerror", lk, Mk), {
        pause: () => {
          Zk.pause(Mk)
        },
        resume: () => {
          Zk.play(Mk)
        },
        seek: kk => {
          const mk = nk(),
            Gk = Math.max(kk, 0);
          Zk.seek(mk > 0 ? Math.min(Gk, mk) : Gk, Mk)
        },
        zC: () => {
          const kk = Zk.seek(Mk);
          return "number" === typeof kk ? Math.max(0, kk) : 0
        },
        getDuration: nk,
        setVolume: kk => {
          (0, xk.e)(Zk, kk, Mk)
        },
        stop: () => {
          ek || (Zk.stop(Mk), Xk(!1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);