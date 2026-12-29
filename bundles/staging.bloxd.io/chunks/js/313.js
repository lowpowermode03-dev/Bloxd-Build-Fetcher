export const id = 313;
export const ids = [313];
export const modules = {
  42061: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      rasterNametag: () => Oh
    });
    var xh = Bh(42065),
      Vh = Bh(42067),
      kh = Bh(42162);
    async function Oh(hh) {
      var bh;
      await kh.k.load();
      const Bh = {
          name: hh.name,
          info: null,
          colour: null !== (bh = hh.nameColour) && void 0 !== bh ? bh : "default",
          ranks: hh.ranks,
          effects: [],
          health: null,
          cv: null,
          hideNameSeed: null,
          player: !hh.isYou && void 0 === hh.relation
        },
        Oh = document.createElement("canvas");
      Oh.getContext("2d", {
        willReadFrequently: !0
      });
      const [vh, Zh] = (0, Vh.c)((0, Vh.f)(xh.c.Nametag, Bh), Oh, !0);
      return 0 === vh || 0 === Zh ? null : {
        src: Oh.toDataURL("image/png"),
        width: vh,
        height: Zh
      }
    }
  },
  42076: (hh, bh, Bh) => {
    function xh(hh, bh, Bh) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(hh, bh).getContext("2d", Bh);
      const xh = document.createElement("canvas");
      return xh.width = hh, xh.height = bh, xh.getContext("2d", Bh)
    }

    function Vh(hh, bh) {
      return hh.getContext("2d", bh)
    }
    Bh.d(bh, {
      e: () => Vh,
      f: () => xh
    })
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);