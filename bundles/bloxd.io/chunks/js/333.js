export const id = 333;
export const ids = [333];
export const modules = {
  43117: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      playDocsSound: () => uF
    });
    var EF = yF(7838),
      VF = yF(13462),
      UF = yF(1484),
      ZF = yF(13456);
    const pF = new Map;

    function uF(FF, LF, yF, uF, HF) {
      let NF, rF = 0;
      if (LF) NF = new EF.Howl({
        src: [`${UF.clientSideServerUrls.staticUrl}/sounds/music/${FF}.mp3`],
        html5: !0,
        volume: yF
      });
      else {
        const LF = (0, VF.q)(FF);
        rF = LF.ms / 1e3, NF = pF.get(FF), NF || (NF = new EF.Howl({
          src: [...LF.src],
          volume: 1
        }), pF.set(FF, NF))
      }
      const AF = LF ? NF.play() : NF.play(ZF.c);
      (0, ZF.d)(NF, yF, AF), uF > 0 && NF.seek(uF, AF);
      const CF = () => {
        const FF = NF.duration();
        return LF || FF > 0 ? FF : rF
      };
      let JF = !1;
      const GF = FF => {
          JF || (JF = !0, NF.off("play", eF, AF), NF.off("end", bF, AF), NF.off("loaderror", QF), NF.off("playerror", vF, AF), LF && NF.unload(), HF.onEnd(FF))
        },
        eF = () => {
          HF.onPlay(CF())
        },
        bF = () => {
          GF(!1)
        },
        vF = (LF, yF) => {
          console.error(`Could not play docs sound ${FF}`, yF), GF(!0)
        },
        QF = (yF, EF) => {
          LF || pF.get(FF) !== NF || (pF.delete(FF), NF.unload()), vF(yF, EF)
        };
      return NF.on("play", eF, AF), NF.once("end", bF, AF), NF.once("loaderror", QF), NF.once("playerror", vF, AF), {
        pause: () => {
          NF.pause(AF)
        },
        resume: () => {
          NF.play(AF)
        },
        seek: FF => {
          const LF = CF(),
            yF = Math.max(FF, 0);
          NF.seek(LF > 0 ? Math.min(yF, LF) : yF, AF)
        },
        YM: () => {
          const FF = NF.seek(AF);
          return "number" === typeof FF ? Math.max(0, FF) : 0
        },
        getDuration: CF,
        setVolume: FF => {
          (0, ZF.d)(NF, FF, AF)
        },
        stop: () => {
          JF || (NF.stop(AF), GF(!1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);