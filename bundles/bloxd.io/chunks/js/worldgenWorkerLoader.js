export const id = 98;
export const ids = [98];
export const modules = {
  55451: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      createWorldgenWorker: () => dt,
      prefetchWorldgenWorker: () => Lt,
      stopWorldgenWorkerPrefetch: () => Yt,
      worldgenWorkerReady: () => gt,
      worldgenWorkerScriptUrl: () => Dt
    });
    const kt = new(Bt(41667).e)(new URL(Bt.p + Bt.u(97), Bt.b), {
      name: "worldgenWorker",
      type: "module"
    });
    let St = !1,
      Nt = !1;

    function gt() {
      return St = !0, kt.ready()
    }

    function Lt() {
      kt.ready()
    }

    function Yt() {
      St || Nt || (Nt = !0, kt.cancel())
    }

    function Dt() {
      return kt.href
    }

    function dt() {
      return kt.start()
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);