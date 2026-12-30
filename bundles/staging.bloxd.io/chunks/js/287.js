export const id = 287;
export const ids = [286, 287];
export const modules = {
  39866: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => dm
    });
    const dm = new Set(["chunkBorders"])
  },
  39861: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      coreDevTools: () => xm,
      devTools: () => Am
    });
    var dm = Um(1603);
    const xm = {
      tools: Um(39866).b,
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
    const Am = new class {
      constructor() {
        this.host = xm
      }
      setHost(mm) {
        this.host = null !== mm && void 0 !== mm ? mm : xm
      }
      supports(mm) {
        return this.host.tools.has(mm)
      }
      downloadScene(mm, Hm) {
        return this.host.downloadScene(mm, Hm)
      }
      setAmbientLightIntensity(mm) {
        return this.host.setAmbientLightIntensity(mm)
      }
      capturePhoto(mm, Hm, Um) {
        return this.host.capturePhoto(mm, Hm, Um)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, dm.nb)((() => {
      Am.setHost(xm)
    }))
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);