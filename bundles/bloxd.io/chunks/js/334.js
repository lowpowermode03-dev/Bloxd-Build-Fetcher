export const id = 334;
export const ids = [334];
export const modules = {
  43529: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      playDocsSound: () => rZ
    });
    var aZ = QZ(8451),
      sZ = QZ(13968),
      GZ = QZ(1514),
      pZ = QZ(13962);
    const yZ = new Map;

    function rZ(ZZ, fZ, QZ, rZ, NZ) {
      let gZ, IZ = 0;
      if (fZ) gZ = new aZ.Howl({
        src: [`${GZ.clientSideServerUrls.staticUrl}/sounds/music/${ZZ}.mp3`],
        html5: !0,
        volume: QZ
      });
      else {
        const fZ = (0, sZ.q)(ZZ);
        IZ = fZ.ms / 1e3, gZ = yZ.get(ZZ), gZ || (gZ = new aZ.Howl({
          src: [...fZ.src],
          volume: 1
        }), yZ.set(ZZ, gZ))
      }
      const CZ = fZ ? gZ.play() : gZ.play(pZ.b);
      (0, pZ.f)(gZ, QZ, CZ), rZ > 0 && gZ.seek(rZ, CZ);
      const KZ = () => {
        const ZZ = gZ.duration();
        return fZ || ZZ > 0 ? ZZ : IZ
      };
      let vZ = !1;
      const uZ = ZZ => {
          vZ || (vZ = !0, gZ.off("play", qZ, CZ), gZ.off("end", zZ, CZ), gZ.off("loaderror", oZ), gZ.off("playerror", hZ, CZ), fZ && gZ.unload(), NZ.onEnd(ZZ))
        },
        qZ = () => {
          NZ.onPlay(KZ())
        },
        zZ = () => {
          uZ(!1)
        },
        hZ = (fZ, QZ) => {
          console.error(`Could not play docs sound ${ZZ}`, QZ), uZ(!0)
        },
        oZ = (QZ, aZ) => {
          fZ || yZ.get(ZZ) !== gZ || (yZ.delete(ZZ), gZ.unload()), hZ(QZ, aZ)
        };
      return gZ.on("play", qZ, CZ), gZ.once("end", zZ, CZ), gZ.once("loaderror", oZ), gZ.once("playerror", hZ, CZ), {
        pause: () => {
          gZ.pause(CZ)
        },
        resume: () => {
          gZ.play(CZ)
        },
        seek: ZZ => {
          const fZ = KZ(),
            QZ = Math.max(ZZ, 0);
          gZ.seek(fZ > 0 ? Math.min(QZ, fZ) : QZ, CZ)
        },
        eW: () => {
          const ZZ = gZ.seek(CZ);
          return "number" === typeof ZZ ? Math.max(0, ZZ) : 0
        },
        getDuration: KZ,
        setVolume: ZZ => {
          (0, pZ.f)(gZ, ZZ, CZ)
        },
        stop: () => {
          vZ || (gZ.stop(CZ), uZ(!1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);