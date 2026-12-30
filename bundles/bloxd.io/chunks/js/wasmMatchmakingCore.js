export const id = 90;
export const ids = [90];
export const modules = {
  43038: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Bm,
      f: () => Dm,
      g: () => Pm,
      j: () => Lm
    });
    let dm = 0;
    const xm = new Set;

    function Am() {
      for (const mm of [...xm]) mm()
    }

    function Dm(mm) {
      let Hm = !0;
      dm++, 1 === dm && Am();
      const Um = () => {
        Hm && (Hm = !1, null === mm || void 0 === mm || mm.removeEventListener("abort", Um), dm--, 0 === dm && Am())
      };
      return null !== mm && void 0 !== mm && mm.aborted ? Um() : null === mm || void 0 === mm || mm.addEventListener("abort", Um, {
        once: !0
      }), Um
    }

    function Bm(mm, Hm) {
      const Um = Dm(Hm);
      return mm.then(Um, Um), mm
    }

    function Pm() {
      return dm > 0
    }

    function Lm(mm) {
      return xm.add(mm), () => {
        xm.delete(mm)
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);