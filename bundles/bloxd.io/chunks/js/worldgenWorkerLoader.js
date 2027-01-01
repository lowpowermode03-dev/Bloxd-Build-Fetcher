export const id = 99;
export const ids = [99];
export const modules = {
  56183: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      createWorldgenWorker: () => vC,
      prefetchWorldgenWorker: () => yC,
      stopWorldgenWorkerPrefetch: () => kC,
      worldgenWorkerReady: () => gC,
      worldgenWorkerScriptUrl: () => GC
    });
    const IC = new(zC(42332).c)(new URL(zC.p + zC.u(98), zC.b), {
      name: "worldgenWorker",
      type: "module"
    });
    let wC = !1,
      cC = !1;

    function gC() {
      return wC = !0, IC.ready()
    }

    function yC() {
      IC.ready()
    }

    function kC() {
      wC || cC || (cC = !0, IC.cancel())
    }

    function GC() {
      return IC.href
    }

    function vC() {
      return IC.start()
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);