export const id = 276;
export const ids = [275, 276];
export const modules = {
  38627: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => uE
    });
    const uE = new Set(["chunkBorders"])
  },
  38621: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      coreDevTools: () => OE,
      devTools: () => pE
    });
    var uE = XE(1661);
    const OE = {
      tools: XE(38627).c,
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
    const pE = new class {
      constructor() {
        this.host = OE
      }
      setHost(EE) {
        this.host = null !== EE && void 0 !== EE ? EE : OE
      }
      supports(EE) {
        return this.host.tools.has(EE)
      }
      downloadScene(EE, mE) {
        return this.host.downloadScene(EE, mE)
      }
      setAmbientLightIntensity(EE) {
        return this.host.setAmbientLightIntensity(EE)
      }
      capturePhoto(EE, mE, XE) {
        return this.host.capturePhoto(EE, mE, XE)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, uE._)((() => {
      pE.setHost(OE)
    }))
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);