export const id = 99;
export const ids = [99];
export const modules = {
  56163: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      createWorldgenWorker: () => WK,
      prefetchWorldgenWorker: () => VK,
      stopWorldgenWorkerPrefetch: () => rK,
      worldgenWorkerReady: () => XK,
      worldgenWorkerScriptUrl: () => QK
    });
    const pK = new(iK(42069).d)(new URL(iK.p + iK.u(98), iK.b), {
      name: "worldgenWorker",
      type: "module"
    });
    let aK = !1,
      AK = !1;

    function XK() {
      return aK = !0, pK.ready()
    }

    function VK() {
      pK.ready()
    }

    function rK() {
      aK || AK || (AK = !0, pK.cancel())
    }

    function QK() {
      return pK.href
    }

    function WK() {
      return pK.start()
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);