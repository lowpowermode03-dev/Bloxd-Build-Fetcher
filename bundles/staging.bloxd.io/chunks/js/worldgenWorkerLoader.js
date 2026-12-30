export const id = 99;
export const ids = [99];
export const modules = {
  55979: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      createWorldgenWorker: () => Cw,
      prefetchWorldgenWorker: () => Ow,
      stopWorldgenWorkerPrefetch: () => Ww,
      worldgenWorkerReady: () => vw,
      worldgenWorkerScriptUrl: () => Sw
    });
    const sw = new(xw(42138).d)(new URL(xw.p + xw.u(98), xw.b), {
      name: "worldgenWorker",
      type: "module"
    });
    let Kw = !1,
      ow = !1;

    function vw() {
      return Kw = !0, sw.ready()
    }

    function Ow() {
      sw.ready()
    }

    function Ww() {
      Kw || ow || (ow = !0, sw.cancel())
    }

    function Sw() {
      return sw.href
    }

    function Cw() {
      return sw.start()
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);