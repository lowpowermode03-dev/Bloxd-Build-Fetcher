export const id = 90;
export const ids = [90];
export const modules = {
  42974: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => yC,
      h: () => gC,
      i: () => kC,
      l: () => GC
    });
    let IC = 0;
    const wC = new Set;

    function cC() {
      for (const CC of [...wC]) CC()
    }

    function gC(CC) {
      let FC = !0;
      IC++, 1 === IC && cC();
      const zC = () => {
        FC && (FC = !1, null === CC || void 0 === CC || CC.removeEventListener("abort", zC), IC--, 0 === IC && cC())
      };
      return null !== CC && void 0 !== CC && CC.aborted ? zC() : null === CC || void 0 === CC || CC.addEventListener("abort", zC, {
        once: !0
      }), zC
    }

    function yC(CC, FC) {
      const zC = gC(FC);
      return CC.then(zC, zC), CC
    }

    function kC() {
      return IC > 0
    }

    function GC(CC) {
      return wC.add(CC), () => {
        wC.delete(CC)
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);