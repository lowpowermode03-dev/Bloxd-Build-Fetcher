export const id = 289;
export const ids = [288, 289];
export const modules = {
  39582: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => am
    });
    const am = new Set(["chunkBorders"])
  },
  39573: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      coreDevTools: () => Xm,
      devTools: () => Om
    });
    var am = Qm(1588);
    const Xm = {
      tools: Qm(39582).b,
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
    const Om = new class {
      constructor() {
        this.host = Xm
      }
      setHost(mm) {
        this.host = null !== mm && void 0 !== mm ? mm : Xm
      }
      supports(mm) {
        return this.host.tools.has(mm)
      }
      downloadScene(mm, xm) {
        return this.host.downloadScene(mm, xm)
      }
      setAmbientLightIntensity(mm) {
        return this.host.setAmbientLightIntensity(mm)
      }
      capturePhoto(mm, xm, Qm) {
        return this.host.capturePhoto(mm, xm, Qm)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, am.pb)((() => {
      Om.setHost(Xm)
    }))
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);