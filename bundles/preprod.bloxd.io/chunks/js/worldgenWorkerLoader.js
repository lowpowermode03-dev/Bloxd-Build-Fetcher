export const id = 99;
export const ids = [99];
export const modules = {
  55956: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      createWorldgenWorker: () => Km,
      prefetchWorldgenWorker: () => gm,
      stopWorldgenWorkerPrefetch: () => Ym,
      worldgenWorkerReady: () => nm,
      worldgenWorkerScriptUrl: () => cm
    });
    const am = new(Qm(41985).b)(new URL(Qm.p + Qm.u(98), Qm.b), {
      name: "worldgenWorker",
      type: "module"
    });
    let Xm = !1,
      Om = !1;

    function nm() {
      return Xm = !0, am.ready()
    }

    function gm() {
      am.ready()
    }

    function Ym() {
      Xm || Om || (Om = !0, am.cancel())
    }

    function cm() {
      return am.href
    }

    function Km() {
      return am.start()
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);