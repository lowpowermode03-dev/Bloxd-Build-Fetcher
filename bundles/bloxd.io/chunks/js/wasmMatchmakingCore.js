export const id = 90;
export const ids = [90];
export const modules = {
  43242: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => HU,
      f: () => dU,
      i: () => sU,
      k: () => hU
    });
    let EU = 0;
    const cU = new Set;

    function XU() {
      for (const UU of [...cU]) UU()
    }

    function dU(UU) {
      let pU = !0;
      EU++, 1 === EU && XU();
      const aU = () => {
        pU && (pU = !1, null === UU || void 0 === UU || UU.removeEventListener("abort", aU), EU--, 0 === EU && XU())
      };
      return null !== UU && void 0 !== UU && UU.aborted ? aU() : null === UU || void 0 === UU || UU.addEventListener("abort", aU, {
        once: !0
      }), aU
    }

    function HU(UU, pU) {
      const aU = dU(pU);
      return UU.then(aU, aU), UU
    }

    function sU() {
      return EU > 0
    }

    function hU(UU) {
      return cU.add(UU), () => {
        cU.delete(UU)
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);