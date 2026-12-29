export const id = 90;
export const ids = [90];
export const modules = {
  42716: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => vh,
      d: () => Oh,
      f: () => Zh,
      h: () => Rh
    });
    let xh = 0;
    const Vh = new Set;

    function kh() {
      for (const hh of [...Vh]) hh()
    }

    function Oh(hh) {
      let bh = !0;
      xh++, 1 === xh && kh();
      const Bh = () => {
        bh && (bh = !1, null === hh || void 0 === hh || hh.removeEventListener("abort", Bh), xh--, 0 === xh && kh())
      };
      return null !== hh && void 0 !== hh && hh.aborted ? Bh() : null === hh || void 0 === hh || hh.addEventListener("abort", Bh, {
        once: !0
      }), Bh
    }

    function vh(hh, bh) {
      const Bh = Oh(bh);
      return hh.then(Bh, Bh), hh
    }

    function Zh() {
      return xh > 0
    }

    function Rh(hh) {
      return Vh.add(hh), () => {
        Vh.delete(hh)
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);