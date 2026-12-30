export const id = 287;
export const ids = [286, 287];
export const modules = {
  39623: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => pK
    });
    const pK = new Set(["chunkBorders"])
  },
  39616: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      coreDevTools: () => aK,
      devTools: () => AK
    });
    var pK = iK(1616);
    const aK = {
      tools: iK(39623).e,
      downloadScene: async () => {
        throw new Error("This client can't download the scene")
      },
      setAmbientLightIntensity: async () => {
        throw new Error("This client can't set the ambient light")
      },
      capturePhoto: async () => {
        throw new Error("No game is drawing yet")
      },
      snapshotNextFrame: async () => {
        throw new Error("No game is drawing yet")
      }
    };
    const AK = new class {
      constructor() {
        this.host = aK
      }
      setHost(KK) {
        this.host = null !== KK && void 0 !== KK ? KK : aK
      }
      supports(KK) {
        return this.host.tools.has(KK)
      }
      downloadScene(KK, wK) {
        return this.host.downloadScene(KK, wK)
      }
      setAmbientLightIntensity(KK) {
        return this.host.setAmbientLightIntensity(KK)
      }
      capturePhoto(KK, wK, iK) {
        return this.host.capturePhoto(KK, wK, iK)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, pK.ib)((() => {
      AK.setHost(aK)
    }))
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);