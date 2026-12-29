export const id = 287;
export const ids = [286, 287];
export const modules = {
  39585: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => xh
    });
    const xh = new Set(["chunkBorders"])
  },
  39579: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      coreDevTools: () => Vh,
      devTools: () => kh
    });
    var xh = Bh(1594);
    const Vh = {
      tools: Bh(39585).e,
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
    const kh = new class {
      constructor() {
        this.host = Vh
      }
      setHost(hh) {
        this.host = null !== hh && void 0 !== hh ? hh : Vh
      }
      supports(hh) {
        return this.host.tools.has(hh)
      }
      downloadScene(hh, bh) {
        return this.host.downloadScene(hh, bh)
      }
      setAmbientLightIntensity(hh) {
        return this.host.setAmbientLightIntensity(hh)
      }
      capturePhoto(hh, bh, Bh) {
        return this.host.capturePhoto(hh, bh, Bh)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, xh.Db)((() => {
      kh.setHost(Vh)
    }))
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);