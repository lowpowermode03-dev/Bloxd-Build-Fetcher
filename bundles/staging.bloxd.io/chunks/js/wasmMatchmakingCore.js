export const id = 90;
export const ids = [90];
export const modules = {
  42679: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => VK,
      e: () => XK,
      g: () => rK,
      j: () => QK
    });
    let pK = 0;
    const aK = new Set;

    function AK() {
      for (const KK of [...aK]) KK()
    }

    function XK(KK) {
      let wK = !0;
      pK++, 1 === pK && AK();
      const iK = () => {
        wK && (wK = !1, null === KK || void 0 === KK || KK.removeEventListener("abort", iK), pK--, 0 === pK && AK())
      };
      return null !== KK && void 0 !== KK && KK.aborted ? iK() : null === KK || void 0 === KK || KK.addEventListener("abort", iK, {
        once: !0
      }), iK
    }

    function VK(KK, wK) {
      const iK = XK(wK);
      return KK.then(iK, iK), KK
    }

    function rK() {
      return pK > 0
    }

    function QK(KK) {
      return aK.add(KK), () => {
        aK.delete(KK)
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);