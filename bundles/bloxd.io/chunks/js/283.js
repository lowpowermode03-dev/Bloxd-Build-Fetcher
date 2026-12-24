export const id = 283;
export const ids = [283];
export const modules = {
  39134: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      coreDevTools: () => Ri,
      devTools: () => Wi
    });
    var ei = Ui(1609);
    const Ri = {
      tools: Ui(39140).e,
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
    const Wi = new class {
      constructor() {
        this.host = Ri
      }
      setHost(ii) {
        this.host = null !== ii && void 0 !== ii ? ii : Ri
      }
      supports(ii) {
        return this.host.tools.has(ii)
      }
      downloadScene(ii, ui) {
        return this.host.downloadScene(ii, ui)
      }
      setAmbientLightIntensity(ii) {
        return this.host.setAmbientLightIntensity(ii)
      }
      capturePhoto(ii, ui, Ui) {
        return this.host.capturePhoto(ii, ui, Ui)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, ei.eb)((() => {
      Wi.setHost(Ri)
    }))
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);