export const id = 99;
export const ids = [99];
export const modules = {
  56645: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      createWorldgenWorker: () => DU,
      prefetchWorldgenWorker: () => HU,
      stopWorldgenWorkerPrefetch: () => sU,
      worldgenWorkerReady: () => dU,
      worldgenWorkerScriptUrl: () => hU
    });
    const EU = new(aU(42577).b)(new URL(aU.p + aU.u(98), aU.b), {
      name: "worldgenWorker",
      type: "module"
    });
    let cU = !1,
      XU = !1;

    function dU() {
      return cU = !0, EU.ready()
    }

    function HU() {
      EU.ready()
    }

    function sU() {
      cU || XU || (XU = !0, EU.cancel())
    }

    function hU() {
      return EU.href
    }

    function DU() {
      return EU.start()
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);