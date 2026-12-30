export const id = 315;
export const ids = [315];
export const modules = {
  41988: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      rasterNametag: () => nm
    });
    var am = Qm(41993),
      Xm = Qm(41997),
      Om = Qm(42078);
    async function nm(mm) {
      var xm;
      await Om.l.load();
      const Qm = {
          name: mm.name,
          info: null,
          colour: null !== (xm = mm.nameColour) && void 0 !== xm ? xm : "default",
          ranks: mm.ranks,
          effects: [],
          health: null,
          Ig: null,
          hideNameSeed: null,
          player: !mm.isYou && void 0 === mm.relation
        },
        nm = document.createElement("canvas");
      nm.getContext("2d", {
        willReadFrequently: !0
      });
      const [gm, Ym] = (0, Xm.b)((0, Xm.d)(am.e.Nametag, Qm), nm, !0);
      return 0 === gm || 0 === Ym ? null : {
        src: nm.toDataURL("image/png"),
        width: gm,
        height: Ym
      }
    }
  },
  42e3: (mm, xm, Qm) => {
    function am(mm, xm, Qm) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(mm, xm).getContext("2d", Qm);
      const am = document.createElement("canvas");
      return am.width = mm, am.height = xm, am.getContext("2d", Qm)
    }

    function Xm(mm, xm) {
      return mm.getContext("2d", xm)
    }
    Qm.d(xm, {
      e: () => Xm,
      h: () => am
    })
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);