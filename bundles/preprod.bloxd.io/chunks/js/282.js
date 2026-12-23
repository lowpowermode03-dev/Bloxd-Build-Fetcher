export const id = 282;
export const ids = [281, 282];
export const modules = {
  39098: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => kV
    });
    const kV = new Set(["chunkBorders"])
  },
  39091: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      coreDevTools: () => iV,
      devTools: () => lV
    });
    var kV = FV(1695);
    const iV = {
      tools: FV(39098).e,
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
    const lV = new class {
      constructor() {
        this.host = iV
      }
      setHost(VV) {
        this.host = null !== VV && void 0 !== VV ? VV : iV
      }
      supports(VV) {
        return this.host.tools.has(VV)
      }
      downloadScene(VV, GV) {
        return this.host.downloadScene(VV, GV)
      }
      setAmbientLightIntensity(VV) {
        return this.host.setAmbientLightIntensity(VV)
      }
      capturePhoto(VV, GV, FV) {
        return this.host.capturePhoto(VV, GV, FV)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, kV.gb)((() => {
      lV.setHost(iV)
    }))
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);