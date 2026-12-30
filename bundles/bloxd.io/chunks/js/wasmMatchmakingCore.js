export const id = 90;
export const ids = [90];
export const modules = {
  42757: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ow,
      h: () => vw,
      j: () => Ww,
      m: () => Sw
    });
    let sw = 0;
    const Kw = new Set;

    function ow() {
      for (const ww of [...Kw]) ww()
    }

    function vw(ww) {
      let dw = !0;
      sw++, 1 === sw && ow();
      const xw = () => {
        dw && (dw = !1, null === ww || void 0 === ww || ww.removeEventListener("abort", xw), sw--, 0 === sw && ow())
      };
      return null !== ww && void 0 !== ww && ww.aborted ? xw() : null === ww || void 0 === ww || ww.addEventListener("abort", xw, {
        once: !0
      }), xw
    }

    function Ow(ww, dw) {
      const xw = vw(dw);
      return ww.then(xw, xw), ww
    }

    function Ww() {
      return sw > 0
    }

    function Sw(ww) {
      return Kw.add(ww), () => {
        Kw.delete(ww)
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);