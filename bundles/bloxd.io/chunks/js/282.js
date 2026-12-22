export const id = 282;
export const ids = [281, 282];
export const modules = {
  39034: (II, LI, eI) => {
    eI.d(LI, {
      d: () => AI
    });
    const AI = new Set(["chunkBorders"])
  },
  39029: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      coreDevTools: () => XI,
      devTools: () => aI
    });
    var AI = eI(1576);
    const XI = {
      tools: eI(39034).d,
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
    const aI = new class {
      constructor() {
        this.host = XI
      }
      setHost(II) {
        this.host = null !== II && void 0 !== II ? II : XI
      }
      supports(II) {
        return this.host.tools.has(II)
      }
      downloadScene(II, LI) {
        return this.host.downloadScene(II, LI)
      }
      setAmbientLightIntensity(II) {
        return this.host.setAmbientLightIntensity(II)
      }
      capturePhoto(II, LI, eI) {
        return this.host.capturePhoto(II, LI, eI)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, AI.db)((() => {
      aI.setHost(XI)
    }))
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);