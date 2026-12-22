export const id = 282;
export const ids = [281, 282];
export const modules = {
  38971: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Qk
    });
    const Qk = new Set(["chunkBorders"])
  },
  38964: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      coreDevTools: () => hk,
      devTools: () => ck
    });
    var Qk = Gk(1553);
    const hk = {
      tools: Gk(38971).d,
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
    const ck = new class {
      constructor() {
        this.host = hk
      }
      setHost(kk) {
        this.host = null !== kk && void 0 !== kk ? kk : hk
      }
      supports(kk) {
        return this.host.tools.has(kk)
      }
      downloadScene(kk, mk) {
        return this.host.downloadScene(kk, mk)
      }
      setAmbientLightIntensity(kk) {
        return this.host.setAmbientLightIntensity(kk)
      }
      capturePhoto(kk, mk, Gk) {
        return this.host.capturePhoto(kk, mk, Gk)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, Qk.T)((() => {
      ck.setHost(hk)
    }))
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);