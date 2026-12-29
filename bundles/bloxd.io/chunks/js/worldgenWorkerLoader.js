export const id = 99;
export const ids = [99];
export const modules = {
  56100: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      createWorldgenWorker: () => nh,
      prefetchWorldgenWorker: () => vh,
      stopWorldgenWorkerPrefetch: () => Zh,
      worldgenWorkerReady: () => Oh,
      worldgenWorkerScriptUrl: () => Rh
    });
    const xh = new(Bh(42054).b)(new URL(Bh.p + Bh.u(98), Bh.b), {
      name: "worldgenWorker",
      type: "module"
    });
    let Vh = !1,
      kh = !1;

    function Oh() {
      return Vh = !0, xh.ready()
    }

    function vh() {
      xh.ready()
    }

    function Zh() {
      Vh || kh || (kh = !0, xh.cancel())
    }

    function Rh() {
      return xh.href
    }

    function nh() {
      return xh.start()
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);