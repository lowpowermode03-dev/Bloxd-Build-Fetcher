export const id = 290;
export const ids = [290];
export const modules = {
  39836: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      coreDevTools: () => wC,
      devTools: () => cC
    });
    var IC = zC(1701);
    const wC = {
      tools: zC(39843).c,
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
    const cC = new class {
      constructor() {
        this.host = wC
      }
      setHost(CC) {
        this.host = null !== CC && void 0 !== CC ? CC : wC
      }
      supports(CC) {
        return this.host.tools.has(CC)
      }
      downloadScene(CC, FC) {
        return this.host.downloadScene(CC, FC)
      }
      setAmbientLightIntensity(CC) {
        return this.host.setAmbientLightIntensity(CC)
      }
      capturePhoto(CC, FC, zC) {
        return this.host.capturePhoto(CC, FC, zC)
      }
    };
    (0, IC.qb)((() => {
      cC.setHost(wC)
    }))
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);