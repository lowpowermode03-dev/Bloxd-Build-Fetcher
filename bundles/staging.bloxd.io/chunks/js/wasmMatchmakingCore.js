export const id = 90;
export const ids = [90];
export const modules = {
  42983: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => vD,
      e: () => TD,
      h: () => nD,
      l: () => sD
    });
    let cD = 0;
    const mD = new Set;

    function kD() {
      for (const DD of [...mD]) DD()
    }

    function TD(DD) {
      let ED = !0;
      cD++, 1 === cD && kD();
      const aD = () => {
        ED && (ED = !1, null === DD || void 0 === DD || DD.removeEventListener("abort", aD), cD--, 0 === cD && kD())
      };
      return null !== DD && void 0 !== DD && DD.aborted ? aD() : null === DD || void 0 === DD || DD.addEventListener("abort", aD, {
        once: !0
      }), aD
    }

    function vD(DD, ED) {
      const aD = TD(ED);
      return DD.then(aD, aD), DD
    }

    function nD() {
      return cD > 0
    }

    function sD(DD) {
      return mD.add(DD), () => {
        mD.delete(DD)
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);