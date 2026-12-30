export const id = 313;
export const ids = [313];
export const modules = {
  42384: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      rasterNametag: () => Dm
    });
    var dm = Um(42386),
      xm = Um(42394),
      Am = Um(42476);
    async function Dm(mm) {
      var Hm;
      await Am.l.load();
      const Um = {
          name: mm.name,
          info: null,
          colour: null !== (Hm = mm.nameColour) && void 0 !== Hm ? Hm : "default",
          ranks: mm.ranks,
          effects: [],
          health: null,
          EB: null,
          hideNameSeed: null,
          player: !mm.isYou && void 0 === mm.relation
        },
        Dm = document.createElement("canvas");
      Dm.getContext("2d", {
        willReadFrequently: !0
      });
      const [Bm, Pm] = (0, xm.b)((0, xm.f)(dm.c.Nametag, Um), Dm, !0);
      return 0 === Bm || 0 === Pm ? null : {
        src: Dm.toDataURL("image/png"),
        width: Bm,
        height: Pm
      }
    }
  },
  42403: (mm, Hm, Um) => {
    function dm(mm, Hm, Um) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(mm, Hm).getContext("2d", Um);
      const dm = document.createElement("canvas");
      return dm.width = mm, dm.height = Hm, dm.getContext("2d", Um)
    }

    function xm(mm, Hm) {
      return mm.getContext("2d", Hm)
    }
    Um.d(Hm, {
      e: () => xm,
      h: () => dm
    })
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);