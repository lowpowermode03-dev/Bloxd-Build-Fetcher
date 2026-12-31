export const id = 290;
export const ids = [290];
export const modules = {
  40144: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      coreDevTools: () => cU,
      devTools: () => XU
    });
    var EU = aU(1715);
    const cU = {
      tools: aU(40150).b,
      downloadScene: async () => {
        throw new Error("This client can't download the scene")
      },
      setAmbientLightIntensity: async () => {
        throw new Error("This client can't set the ambient light")
      },
      capturePhoto: async () => {
        throw new Error("No game is drawing yet")
      }
    };
    const XU = new class {
      constructor() {
        this.host = cU
      }
      setHost(UU) {
        this.host = null !== UU && void 0 !== UU ? UU : cU
      }
      supports(UU) {
        return this.host.tools.has(UU)
      }
      downloadScene(UU, pU) {
        return this.host.downloadScene(UU, pU)
      }
      setAmbientLightIntensity(UU) {
        return this.host.setAmbientLightIntensity(UU)
      }
      capturePhoto(UU, pU, aU) {
        return this.host.capturePhoto(UU, pU, aU)
      }
    };
    (0, EU.ub)((() => {
      XU.setHost(cU)
    }))
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);