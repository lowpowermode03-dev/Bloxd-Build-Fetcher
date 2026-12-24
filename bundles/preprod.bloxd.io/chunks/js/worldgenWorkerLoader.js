export const id = 98;
export const ids = [98];
export const modules = {
  55576: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      createWorldgenWorker: () => vi,
      prefetchWorldgenWorker: () => li,
      stopWorldgenWorkerPrefetch: () => Gi,
      worldgenWorkerReady: () => mi,
      worldgenWorkerScriptUrl: () => Ii
    });
    const ei = new(Ui(41611).b)(new URL(Ui.p + Ui.u(97), Ui.b), {
      name: "worldgenWorker",
      type: "module"
    });
    let Ri = !1,
      Wi = !1;

    function mi() {
      return Ri = !0, ei.ready()
    }

    function li() {
      ei.ready()
    }

    function Gi() {
      Ri || Wi || (Wi = !0, ei.cancel())
    }

    function Ii() {
      return ei.href
    }

    function vi() {
      return ei.start()
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);