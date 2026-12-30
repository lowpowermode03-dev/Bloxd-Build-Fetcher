export const id = 99;
export const ids = [99];
export const modules = {
  56205: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      createWorldgenWorker: () => Fm,
      prefetchWorldgenWorker: () => Bm,
      stopWorldgenWorkerPrefetch: () => Pm,
      worldgenWorkerReady: () => Dm,
      worldgenWorkerScriptUrl: () => Lm
    });
    const dm = new(Um(42378).d)(new URL(Um.p + Um.u(98), Um.b), {
      name: "worldgenWorker",
      type: "module"
    });
    let xm = !1,
      Am = !1;

    function Dm() {
      return xm = !0, dm.ready()
    }

    function Bm() {
      dm.ready()
    }

    function Pm() {
      xm || Am || (Am = !0, dm.cancel())
    }

    function Lm() {
      return dm.href
    }

    function Fm() {
      return dm.start()
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);