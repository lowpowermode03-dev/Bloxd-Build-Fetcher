export const id = 289;
export const ids = [288, 289];
export const modules = {
  39893: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => cD
    });
    const cD = new Set(["chunkBorders"])
  },
  39889: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      coreDevTools: () => mD,
      devTools: () => kD
    });
    var cD = aD(1656);
    const mD = {
      tools: aD(39893).b,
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
    const kD = new class {
      constructor() {
        this.host = mD
      }
      setHost(DD) {
        this.host = null !== DD && void 0 !== DD ? DD : mD
      }
      supports(DD) {
        return this.host.tools.has(DD)
      }
      downloadScene(DD, ED) {
        return this.host.downloadScene(DD, ED)
      }
      setAmbientLightIntensity(DD) {
        return this.host.setAmbientLightIntensity(DD)
      }
      capturePhoto(DD, ED, aD) {
        return this.host.capturePhoto(DD, ED, aD)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, cD.tb)((() => {
      kD.setHost(mD)
    }))
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);