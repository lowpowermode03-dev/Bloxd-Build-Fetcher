export const id = 98;
export const ids = [98];
export const modules = {
  55979: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      createWorldgenWorker: () => gZ,
      prefetchWorldgenWorker: () => yZ,
      stopWorldgenWorkerPrefetch: () => rZ,
      worldgenWorkerReady: () => pZ,
      worldgenWorkerScriptUrl: () => NZ
    });
    const aZ = new(QZ(42108).d)(new URL(QZ.p + QZ.u(97), QZ.b), {
      name: "worldgenWorker",
      type: "module"
    });
    let sZ = !1,
      GZ = !1;

    function pZ() {
      return sZ = !0, aZ.ready()
    }

    function yZ() {
      aZ.ready()
    }

    function rZ() {
      sZ || GZ || (GZ = !0, aZ.cancel())
    }

    function NZ() {
      return aZ.href
    }

    function gZ() {
      return aZ.start()
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);