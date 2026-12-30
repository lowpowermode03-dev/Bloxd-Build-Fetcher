export const id = 90;
export const ids = [90];
export const modules = {
  42609: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => gm,
      e: () => nm,
      f: () => Ym,
      h: () => cm
    });
    let am = 0;
    const Xm = new Set;

    function Om() {
      for (const mm of [...Xm]) mm()
    }

    function nm(mm) {
      let xm = !0;
      am++, 1 === am && Om();
      const Qm = () => {
        xm && (xm = !1, null === mm || void 0 === mm || mm.removeEventListener("abort", Qm), am--, 0 === am && Om())
      };
      return null !== mm && void 0 !== mm && mm.aborted ? Qm() : null === mm || void 0 === mm || mm.addEventListener("abort", Qm, {
        once: !0
      }), Qm
    }

    function gm(mm, xm) {
      const Qm = nm(xm);
      return mm.then(Qm, Qm), mm
    }

    function Ym() {
      return am > 0
    }

    function cm(mm) {
      return Xm.add(mm), () => {
        Xm.delete(mm)
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);