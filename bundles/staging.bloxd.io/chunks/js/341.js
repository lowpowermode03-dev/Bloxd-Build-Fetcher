export const id = 341;
export const ids = [341];
export const modules = {
  43771: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      playDocsSound: () => kC
    });
    var IC = zC(8789),
      wC = zC(14459),
      cC = zC(1558),
      gC = zC(14448);
    const yC = new Map;

    function kC(CC, FC, zC, kC, GC) {
      let vC, pC = 0;
      if (FC) vC = new IC.Howl({
        src: [`${cC.clientSideServerUrls.staticUrl}/sounds/music/${CC}.mp3`],
        html5: !0,
        volume: zC
      });
      else {
        const FC = (0, wC.l)(CC);
        pC = FC.ms / 1e3, vC = yC.get(CC), vC || (vC = new IC.Howl({
          src: [...FC.src],
          volume: 1
        }), yC.set(CC, vC))
      }
      const nC = FC ? vC.play() : (0, gC.e)(vC, zC);
      kC > 0 && vC.seek(kC, nC);
      const MC = () => {
        const CC = vC.duration();
        return FC || CC > 0 ? CC : pC
      };
      let NC = !1;
      const iC = CC => {
          NC || (NC = !0, vC.off("play", tC, nC), vC.off("end", JC, nC), vC.off("loaderror", UC), vC.off("playerror", fC, nC), FC && vC.unload(), GC.onEnd(CC))
        },
        tC = () => {
          GC.onPlay(MC())
        },
        JC = () => {
          iC(!1)
        },
        fC = (FC, zC) => {
          console.error(`Could not play docs sound ${CC}`, zC), iC(!0)
        },
        UC = (zC, IC) => {
          FC || yC.get(CC) !== vC || (yC.delete(CC), vC.unload()), fC(zC, IC)
        };
      return vC.on("play", tC, nC), vC.once("end", JC, nC), vC.once("loaderror", UC), vC.once("playerror", fC, nC), {
        pause: () => {
          vC.pause(nC)
        },
        resume: () => {
          vC.play(nC)
        },
        seek: CC => {
          const FC = MC(),
            zC = Math.max(CC, 0);
          vC.seek(FC > 0 ? Math.min(zC, FC) : zC, nC)
        },
        wW: () => {
          const CC = vC.seek(nC);
          return "number" === typeof CC ? Math.max(0, CC) : 0
        },
        getDuration: MC,
        setVolume: CC => {
          (0, gC.g)(vC, CC, nC)
        },
        stop: () => {
          NC || (vC.stop(nC), iC(!1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);