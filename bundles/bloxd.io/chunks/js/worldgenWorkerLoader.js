export const id = 99;
export const ids = [99];
export const modules = {
  56368: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      createWorldgenWorker: () => ID,
      prefetchWorldgenWorker: () => vD,
      stopWorldgenWorkerPrefetch: () => nD,
      worldgenWorkerReady: () => TD,
      worldgenWorkerScriptUrl: () => sD
    });
    const cD = new(aD(42366).b)(new URL(aD.p + aD.u(98), aD.b), {
      name: "worldgenWorker",
      type: "module"
    });
    let mD = !1,
      kD = !1;

    function TD() {
      return mD = !0, cD.ready()
    }

    function vD() {
      cD.ready()
    }

    function nD() {
      mD || kD || (kD = !0, cD.cancel())
    }

    function sD() {
      return cD.href
    }

    function ID() {
      return cD.start()
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);