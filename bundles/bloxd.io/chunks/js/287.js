export const id = 287;
export const ids = [286, 287];
export const modules = {
  39716: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => sw
    });
    const sw = new Set(["chunkBorders"])
  },
  39709: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      coreDevTools: () => Kw,
      devTools: () => ow
    });
    var sw = xw(1693);
    const Kw = {
      tools: xw(39716).e,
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
    const ow = new class {
      constructor() {
        this.host = Kw
      }
      setHost(ww) {
        this.host = null !== ww && void 0 !== ww ? ww : Kw
      }
      supports(ww) {
        return this.host.tools.has(ww)
      }
      downloadScene(ww, dw) {
        return this.host.downloadScene(ww, dw)
      }
      setAmbientLightIntensity(ww) {
        return this.host.setAmbientLightIntensity(ww)
      }
      capturePhoto(ww, dw, xw) {
        return this.host.capturePhoto(ww, dw, xw)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, sw.rb)((() => {
      ow.setHost(Kw)
    }))
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);