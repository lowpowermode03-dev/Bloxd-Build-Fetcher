export const id = 285;
export const ids = [284, 285];
export const modules = {
  39658: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => aZ
    });
    const aZ = new Set(["chunkBorders"])
  },
  39653: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      coreDevTools: () => sZ,
      devTools: () => GZ
    });
    var aZ = QZ(1614);
    const sZ = {
      tools: QZ(39658).c,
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
    const GZ = new class {
      constructor() {
        this.host = sZ
      }
      setHost(ZZ) {
        this.host = null !== ZZ && void 0 !== ZZ ? ZZ : sZ
      }
      supports(ZZ) {
        return this.host.tools.has(ZZ)
      }
      downloadScene(ZZ, fZ) {
        return this.host.downloadScene(ZZ, fZ)
      }
      setAmbientLightIntensity(ZZ) {
        return this.host.setAmbientLightIntensity(ZZ)
      }
      capturePhoto(ZZ, fZ, QZ) {
        return this.host.capturePhoto(ZZ, fZ, QZ)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, aZ.ib)((() => {
      GZ.setHost(sZ)
    }))
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);