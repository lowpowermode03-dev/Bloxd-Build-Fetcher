export const id = 284;
export const ids = [283, 284];
export const modules = {
  39197: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => kt
    });
    const kt = new Set(["chunkBorders"])
  },
  39191: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      coreDevTools: () => St,
      devTools: () => Nt
    });
    var kt = Bt(1590);
    const St = {
      tools: Bt(39197).b,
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
    const Nt = new class {
      constructor() {
        this.host = St
      }
      setHost(tt) {
        this.host = null !== tt && void 0 !== tt ? tt : St
      }
      supports(tt) {
        return this.host.tools.has(tt)
      }
      downloadScene(tt, rt) {
        return this.host.downloadScene(tt, rt)
      }
      setAmbientLightIntensity(tt) {
        return this.host.setAmbientLightIntensity(tt)
      }
      capturePhoto(tt, rt, Bt) {
        return this.host.capturePhoto(tt, rt, Bt)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, kt.jb)((() => {
      Nt.setHost(St)
    }))
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);