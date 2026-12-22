export const id = 282;
export const ids = [281, 282];
export const modules = {
  39111: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => EF
    });
    const EF = new Set(["chunkBorders"])
  },
  39109: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      coreDevTools: () => VF,
      devTools: () => UF
    });
    var EF = yF(1609);
    const VF = {
      tools: yF(39111).b,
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
    const UF = new class {
      constructor() {
        this.host = VF
      }
      setHost(FF) {
        this.host = null !== FF && void 0 !== FF ? FF : VF
      }
      supports(FF) {
        return this.host.tools.has(FF)
      }
      downloadScene(FF, LF) {
        return this.host.downloadScene(FF, LF)
      }
      setAmbientLightIntensity(FF) {
        return this.host.setAmbientLightIntensity(FF)
      }
      capturePhoto(FF, LF, yF) {
        return this.host.capturePhoto(FF, LF, yF)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, EF.$)((() => {
      UF.setHost(VF)
    }))
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);