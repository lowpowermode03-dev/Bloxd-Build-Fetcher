export const id = 339;
export const ids = [339];
export const modules = {
  43748: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      playDocsSound: () => nD
    });
    var cD = aD(8652),
      mD = aD(14255),
      kD = aD(1530),
      TD = aD(14245);
    const vD = new Map;

    function nD(DD, ED, aD, nD, sD) {
      let ID, uD = 0;
      if (ED) ID = new cD.Howl({
        src: [`${kD.clientSideServerUrls.staticUrl}/sounds/music/${DD}.mp3`],
        html5: !0,
        volume: aD
      });
      else {
        const ED = (0, mD.s)(DD);
        uD = ED.ms / 1e3, ID = vD.get(DD), ID || (ID = new cD.Howl({
          src: [...ED.src],
          volume: 1
        }), vD.set(DD, ID))
      }
      const yD = ED ? ID.play() : (0, TD.c)(ID, aD);
      nD > 0 && ID.seek(nD, yD);
      const SD = () => {
        const DD = ID.duration();
        return ED || DD > 0 ? DD : uD
      };
      let CD = !1;
      const FD = DD => {
          CD || (CD = !0, ID.off("play", jD, yD), ID.off("end", VD, yD), ID.off("loaderror", bD), ID.off("playerror", eD, yD), ED && ID.unload(), sD.onEnd(DD))
        },
        jD = () => {
          sD.onPlay(SD())
        },
        VD = () => {
          FD(!1)
        },
        eD = (ED, aD) => {
          console.error(`Could not play docs sound ${DD}`, aD), FD(!0)
        },
        bD = (aD, cD) => {
          ED || vD.get(DD) !== ID || (vD.delete(DD), ID.unload()), eD(aD, cD)
        };
      return ID.on("play", jD, yD), ID.once("end", VD, yD), ID.once("loaderror", bD), ID.once("playerror", eD, yD), {
        pause: () => {
          ID.pause(yD)
        },
        resume: () => {
          ID.play(yD)
        },
        seek: DD => {
          const ED = SD(),
            aD = Math.max(DD, 0);
          ID.seek(ED > 0 ? Math.min(aD, ED) : aD, yD)
        },
        xW: () => {
          const DD = ID.seek(yD);
          return "number" === typeof DD ? Math.max(0, DD) : 0
        },
        getDuration: SD,
        setVolume: DD => {
          (0, TD.e)(ID, DD, yD)
        },
        stop: () => {
          CD || (ID.stop(yD), FD(!1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);