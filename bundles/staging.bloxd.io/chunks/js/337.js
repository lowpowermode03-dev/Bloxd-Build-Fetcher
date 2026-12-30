export const id = 337;
export const ids = [337];
export const modules = {
  43428: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      playDocsSound: () => rK
    });
    var pK = iK(8708),
      aK = iK(14391),
      AK = iK(1505),
      XK = iK(14377);
    const VK = new Map;

    function rK(KK, wK, iK, rK, QK) {
      let WK, UK = 0;
      if (wK) WK = new pK.Howl({
        src: [`${AK.clientSideServerUrls.staticUrl}/sounds/music/${KK}.mp3`],
        html5: !0,
        volume: iK
      });
      else {
        const wK = (0, aK.w)(KK);
        UK = wK.ms / 1e3, WK = VK.get(KK), WK || (WK = new pK.Howl({
          src: [...wK.src],
          volume: 1
        }), VK.set(KK, WK))
      }
      const vK = wK ? WK.play() : WK.play(XK.b);
      (0, XK.d)(WK, iK, vK), rK > 0 && WK.seek(rK, vK);
      const sK = () => {
        const KK = WK.duration();
        return wK || KK > 0 ? KK : UK
      };
      let jK = !1;
      const tK = KK => {
          jK || (jK = !0, WK.off("play", RK, vK), WK.off("end", cK, vK), WK.off("loaderror", uK), WK.off("playerror", PK, vK), wK && WK.unload(), QK.onEnd(KK))
        },
        RK = () => {
          QK.onPlay(sK())
        },
        cK = () => {
          tK(!1)
        },
        PK = (wK, iK) => {
          console.error(`Could not play docs sound ${KK}`, iK), tK(!0)
        },
        uK = (iK, pK) => {
          wK || VK.get(KK) !== WK || (VK.delete(KK), WK.unload()), PK(iK, pK)
        };
      return WK.on("play", RK, vK), WK.once("end", cK, vK), WK.once("loaderror", uK), WK.once("playerror", PK, vK), {
        pause: () => {
          WK.pause(vK)
        },
        resume: () => {
          WK.play(vK)
        },
        seek: KK => {
          const wK = sK(),
            iK = Math.max(KK, 0);
          WK.seek(wK > 0 ? Math.min(iK, wK) : iK, vK)
        },
        yI: () => {
          const KK = WK.seek(vK);
          return "number" === typeof KK ? Math.max(0, KK) : 0
        },
        getDuration: sK,
        setVolume: KK => {
          (0, XK.d)(WK, KK, vK)
        },
        stop: () => {
          jK || (WK.stop(vK), tK(!1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);